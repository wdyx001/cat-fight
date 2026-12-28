import { Client, type Room } from "colyseus.js";
import {
  GARDEN3D_ROOM_NAME,
  type Garden3DEvent,
  type Garden3DSnapshot,
  type Garden3DPong
} from "../../../shared/garden3d";
import type { Appearance } from "./content";

/**
 * 3D《幸福花园》联机客户端：只负责连接、发意图、收快照与事件。
 * 真正的移动校验、对视开战、猫猫斗结算都在服务器 Garden3DRoom 里。
 */
export interface GardenNetBridge {
  readonly sessionId: string;
  sendMove(x: number, z: number, yaw: number, moving: boolean, title: string): void;
  sendAction(action: "q" | "c" | "g" | "x"): void;
  sendF(down: boolean): void;
  sendT(down: boolean): void;
  /** 最近测得的往返延迟（毫秒），用于自适应插值缓冲；未测到时返回 null。 */
  getRttMs?(): number | null;
}

export type GardenNetStatus = "idle" | "connecting" | "online" | "reconnecting" | "error" | "left";

export function garden3dEndpoint(): string {
  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get("server");
  if (fromQuery) return fromQuery;
  const fromEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_SERVER_URL;
  if (fromEnv) return fromEnv;
  const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
  // 开发时 Vite 跑在 5173，服务器默认 2567；生产构建同源托管。
  if (window.location.port === "5173") return `${proto}//${window.location.hostname}:2567`;
  return `${proto}//${window.location.host}`;
}

/**
 * 房间码查询 API 的地址前缀。
 * 默认与页面同源；如果通过 ?server=wss://xxx 指定了独立的云端服务器（例如静态页面 + 云端后端），
 * 则把 ws(s) 地址换算成 http(s) 源，房间码查询也走那台服务器。
 */
export function garden3dHttpBase(): string {
  const server = new URLSearchParams(window.location.search).get("server");
  if (!server) return "";
  try {
    const url = new URL(server);
    url.protocol = url.protocol === "wss:" ? "https:" : "http:";
    return url.origin;
  } catch {
    return "";
  }
}

export class GardenNet implements GardenNetBridge {
  private readonly client: Client;
  private room: Room | null = null;
  private reconnectionToken: string | null = null;
  private pingTimer: number | null = null;
  private lastMoveSentAt = 0;
  private rttMs = 0;
  private leaving = false;
  private reconnecting = false;

  sessionId = "";
  status: GardenNetStatus = "idle";
  snapshot: Garden3DSnapshot | null = null;
  onSnapshot: ((snapshot: Garden3DSnapshot) => void) | null = null;
  onEvent: ((event: Garden3DEvent) => void) | null = null;
  onStatus: ((status: GardenNetStatus, text: string) => void) | null = null;

  constructor(endpoint: string = garden3dEndpoint()) {
    this.client = new Client(endpoint);
  }

  /** 创建一个新房间（其他玩家用房间码加入）。 */
  async createRoom(name: string, title: string, appearance: Appearance): Promise<void> {
    this.leaving = false;
    this.setStatus("connecting", "正在创建房间…");
    const options = { name, title, appearance };
    try {
      const room: Room = await this.client.create(GARDEN3D_ROOM_NAME, options);
      this.attachRoom(room);
      this.setStatus("online", "联机中");
    } catch (err) {
      this.setStatus("error", "创建房间失败（服务器没开或连接失败）");
      throw err;
    }
  }

  /** 用 5 位房间码加入朋友创建的房间。 */
  async joinRoomByCode(code: string, name: string, title: string, appearance: Appearance): Promise<void> {
    this.leaving = false;
    const clean = code.trim().toUpperCase();
    if (!/^[A-Z0-9]{4,6}$/.test(clean)) {
      this.setStatus("error", "房间码格式不对（4–6 位字母数字）");
      throw new Error("bad room code");
    }
    this.setStatus("connecting", `正在查找房间 ${clean}…`);
    let roomId = "";
    try {
      const res = await fetch(`${garden3dHttpBase()}/api/room-code/${encodeURIComponent(clean)}`, { cache: "no-store" });
      if (!res.ok) throw new Error("not found");
      const data = (await res.json()) as { roomId?: string };
      if (!data.roomId) throw new Error("not found");
      roomId = data.roomId;
    } catch {
      this.setStatus("error", "房间不存在或已关闭");
      throw new Error("room not found");
    }
    try {
      const room: Room = await this.client.joinById(roomId, { name, title, appearance });
      this.attachRoom(room);
      this.setStatus("online", "联机中");
    } catch (err) {
      this.setStatus("error", "加入房间失败（房间可能已满或已关闭）");
      throw err;
    }
  }

  async join(name: string, title: string, appearance: Appearance): Promise<void> {
    // 兼容旧调用：等价于创建新房间。
    try {
      await this.createRoom(name, title, appearance);
    } catch (err) {
      throw err;
    }
  }

  private setStatus(status: GardenNetStatus, text: string): void {
    this.status = status;
    this.onStatus?.(status, text);
  }

  private attachRoom(room: Room): void {
    this.room = room;
    this.sessionId = room.sessionId;
    this.reconnectionToken = room.reconnectionToken ?? this.reconnectionToken;
    this.reconnecting = false;

    room.onMessage("snapshot", (snapshot: Garden3DSnapshot) => {
      this.snapshot = snapshot;
      this.onSnapshot?.(snapshot);
    });
    room.onMessage("event", (event: Garden3DEvent) => {
      this.onEvent?.(event);
    });
    room.onMessage("pong", (pong: Garden3DPong) => {
      // 用 ping 里带回的 clientTime 估算 RTT，取指数平滑。
      const sample = Math.max(0, Date.now() - (pong?.clientTime ?? Date.now()));
      if (sample < 5000) this.rttMs = this.rttMs > 0 ? this.rttMs * 0.7 + sample * 0.3 : sample;
    });
    room.onError((code, message) => {
      console.warn("[garden3d] room error", code, message);
    });
    room.onLeave(() => {
      this.stopPing();
      this.room = null;
      if (this.leaving) {
        this.setStatus("left", "已离开联机");
        return;
      }
      this.handleUnexpectedLeave();
    });
    this.startPing();
    try {
      room.send("ping", { clientTime: Date.now() });
    } catch {
      // ignore
    }
  }

  private startPing(): void {
    this.stopPing();
    this.pingTimer = window.setInterval(() => {
      try {
        this.room?.send("ping", { clientTime: Date.now() });
      } catch {
        // 忽略：由 onLeave 处理
      }
    }, 2000);
  }

  getRttMs(): number | null {
    return this.rttMs > 0 ? this.rttMs : null;
  }

  private stopPing(): void {
    if (this.pingTimer !== null) {
      window.clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
  }

  private handleUnexpectedLeave(): void {
    if (this.reconnecting) return;
    this.reconnecting = true;
    const token = this.reconnectionToken;
    this.setStatus("reconnecting", "联机断开，正在重连…");
    if (!token) {
      this.reconnecting = false;
      this.setStatus("error", "联机已断开");
      return;
    }
    void (async () => {
      for (let attempt = 0; attempt < 8; attempt++) {
        try {
          const room = await this.client.reconnect(token);
          this.attachRoom(room);
          this.setStatus("online", "已重连");
          return;
        } catch {
          await new Promise<void>((resolve) => window.setTimeout(resolve, 400));
        }
      }
      this.reconnecting = false;
      this.reconnectionToken = null;
      this.setStatus("error", "联机重连失败，已切回单机");
    })();
  }

  // ------------------------------------------------------------ GardenNetBridge

  sendMove(x: number, z: number, yaw: number, moving: boolean, title: string): void {
    const room = this.room;
    if (!room) return;
    const now = performance.now();
    if (now - this.lastMoveSentAt < 88) return; // ~11Hz，省隧道上行带宽，抖动更小
    this.lastMoveSentAt = now;
    try {
      room.send("move", { x, z, yaw, moving, title });
    } catch {
      // ignore
    }
  }

  sendAction(action: "q" | "c" | "g" | "x"): void {
    try {
      this.room?.send("action", { action });
    } catch {
      // ignore
    }
  }

  sendF(down: boolean): void {
    try {
      this.room?.send("f", { down });
    } catch {
      // ignore
    }
  }

  sendT(down: boolean): void {
    try {
      this.room?.send("t", { down });
    } catch {
      // ignore
    }
  }

  leave(): void {
    this.leaving = true;
    this.stopPing();
    this.setStatus("left", "已离开联机");
    const room = this.room;
    this.room = null;
    if (room) void room.leave();
  }
}
