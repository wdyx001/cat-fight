import { Client, type Room } from "colyseus.js";
import {
  ROOM_NAME,
  type ClientMessageName,
  type PongMessage,
  type ServerEvent,
  type SnapshotMessage
} from "../../shared/protocol";

export type NetStatusKind = "ok" | "warn" | "error" | "info";
export type NetStatusHandler = (text: string, kind: NetStatusKind) => void;

export class NetClient {
  private readonly client: Client;
  private room: Room | null = null;
  private seqByChannel = new Map<string, number>();

  private latestSnapshot: SnapshotMessage | null = null;
  private eventQueue: ServerEvent[] = [];
  private pingTimer: number | null = null;
  private reconnecting = false;
  private leaving = false;
  private reconnectionToken: string | null = null;

  private clockOffset = 0;
  private bestRtt = Number.POSITIVE_INFINITY;
  private clockSynced = false;

  sessionId = "";
  onSnapshot: ((snapshot: SnapshotMessage) => void) | null = null;
  onEvent: ((event: ServerEvent) => void) | null = null;
  onStatus: NetStatusHandler | null = null;

  constructor(endpoint: string) {
    this.client = new Client(endpoint);
  }

  async join(name: string): Promise<void> {
    this.emitStatus("连接中…", "info");
    const room = await this.client.joinOrCreate(ROOM_NAME, { name });
    this.attachRoom(room);
    this.emitStatus(`已连接 · 房间 ${room.roomId}`, "ok");
  }

  getSnapshot(): SnapshotMessage | null {
    return this.latestSnapshot;
  }

  serverNow(): number {
    return Date.now() + this.clockOffset;
  }

  getRtt(): number | null {
    return this.clockSynced ? this.bestRtt : null;
  }

  bindHandlers(
    onSnapshot: (snapshot: SnapshotMessage) => void,
    onEvent: (event: ServerEvent) => void
  ): void {
    this.onSnapshot = onSnapshot;
    this.onEvent = onEvent;
    if (this.latestSnapshot) onSnapshot(this.latestSnapshot);
    const queued = this.eventQueue;
    this.eventQueue = [];
    for (const event of queued) onEvent(event);
  }

  private emitStatus(text: string, kind: NetStatusKind): void {
    this.onStatus?.(text, kind);
  }

  private attachRoom(room: Room): void {
    this.room = room;
    this.sessionId = room.sessionId;
    this.reconnectionToken = room.reconnectionToken ?? this.reconnectionToken;
    this.leaving = false;
    this.bestRtt = Number.POSITIVE_INFINITY;

    room.onMessage("snapshot", (snapshot: SnapshotMessage) => {
      this.latestSnapshot = snapshot;
      if (!this.clockSynced) {
        // 还没有 pong 时的粗略兜底；真正精度来自 ping/pong 的最小 RTT。
        this.clockOffset = snapshot.serverTime - Date.now();
      }
      this.onSnapshot?.(snapshot);
    });
    room.onMessage("event", (event: ServerEvent) => {
      if (this.onEvent) this.onEvent(event);
      else {
        this.eventQueue.push(event);
        if (this.eventQueue.length > 100) this.eventQueue.shift();
      }
    });
    room.onMessage("pong", (message: PongMessage) => {
      this.handlePong(message);
    });
    room.onError((code, message) => {
      console.error("[catfight] room error", code, message);
      this.emitStatus(`网络错误 (${code})`, "error");
    });
    room.onLeave((code) => {
      console.warn("[catfight] room leave", code);
      if (this.leaving) {
        this.emitStatus("已离开房间", "info");
        return;
      }
      this.handleUnexpectedLeave();
    });

    this.startPing();
  }

  private startPing(): void {
    if (this.pingTimer !== null) {
      window.clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    this.sendPing();
    this.pingTimer = window.setInterval(() => this.sendPing(), 2000);
  }

  private sendPing(): void {
    if (!this.room) return;
    try {
      this.room.send("ping", { clientTime: Date.now() });
    } catch {
      // 连接断开时由 onLeave 处理
    }
  }

  private handlePong(message: PongMessage): void {
    const rtt = Date.now() - message.clientTime;
    if (!Number.isFinite(rtt) || rtt < 0) return;
    if (rtt <= this.bestRtt) {
      this.bestRtt = rtt;
      this.clockOffset = message.serverTime - (message.clientTime + rtt / 2);
      this.clockSynced = true;
    }
  }

  private handleUnexpectedLeave(): void {
    if (this.reconnecting) return;
    this.reconnecting = true;
    this.room = null;
    if (this.pingTimer !== null) {
      window.clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    this.emitStatus("连接断开，正在重连…", "warn");
    void this.tryReconnect();
  }

  private async tryReconnect(): Promise<void> {
    const token = this.reconnectionToken;
    if (!token) {
      this.reconnecting = false;
      this.emitStatus("连接断开，无法重连", "error");
      return;
    }

    // 服务器的 allowReconnection 窗口是 5 秒；这里最多尝试约 4 秒。
    for (let attempt = 0; attempt < 10; attempt++) {
      try {
        const room = await this.client.reconnect(token);
        this.reconnecting = false;
        this.clockSynced = false;
        this.bestRtt = Number.POSITIVE_INFINITY;
        this.attachRoom(room);
        this.emitStatus("重连成功", "ok");
        return;
      } catch {
        await new Promise<void>((resolve) => window.setTimeout(resolve, 350));
      }
    }
    this.reconnecting = false;
    this.emitStatus("重连失败，请刷新页面", "error");
  }

  private send(type: ClientMessageName, payload: Record<string, unknown> = {}): void {
    if (!this.room) return;
    const seq = (this.seqByChannel.get(type) ?? 0) + 1;
    this.seqByChannel.set(type, seq);
    try {
      this.room.send(type, { ...payload, seq });
    } catch (err) {
      console.warn("[catfight] send failed", type, err);
    }
  }

  // ---- 输入意图 -----------------------------------------------------------

  move(x: number, y: number): void {
    this.send("moveInput", { x, y });
  }

  interact(targetId: string): void {
    this.send("encounterReq", { targetId });
  }

  respondEncounter(accept: boolean): void {
    const enc = this.latestSnapshot?.encounter;
    if (!enc) return;
    this.send("encounterRes", { encounterId: enc.id, accept });
  }

  scareConfirm(): void {
    const enc = this.latestSnapshot?.encounter;
    if (!enc) return;
    this.send("scareConfirm", { encounterId: enc.id });
  }

  battleConfirm(): void {
    const enc = this.latestSnapshot?.encounter;
    if (!enc) return;
    this.send("battleConfirm", { encounterId: enc.id });
  }

  neiTap(): void {
    this.send("neiTap", {});
  }

  haqi(): void {
    this.send("haqi", {});
  }

  laowu(): void {
    this.send("laowu", {});
  }

  enhance(tier: 30 | 60 | 90): void {
    this.send("enhance", { tier });
  }

  attack(type: "light" | "heavy", dirX: number, dirY: number): void {
    // clientTime 使用由 ping/pong 校时后的服务器时间估计，仅供 200ms 同时拍击判定。
    this.send("attack", { type, dirX, dirY, clientTime: this.serverNow() });
  }

  grappleClick(): void {
    const enc = this.latestSnapshot?.encounter;
    const grapple = enc?.grapple;
    if (!grapple) return;
    this.send("grappleClick", { grappleId: grapple.id, clientTime: this.serverNow() });
  }

  leaveEncounter(): void {
    this.send("leave", {});
  }

  detach(): void {
    this.send("detach", {});
  }

  emote(text: string): void {
    this.send("emote", { text });
  }

  dispose(): void {
    this.leaving = true;
    if (this.pingTimer !== null) {
      window.clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    void this.room?.leave();
  }
}
