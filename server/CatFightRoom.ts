import { Room, type Client } from "@colyseus/core";
import * as C from "../shared/constants";
import type { ClientMessageName, ServerEvent, SnapshotMessage } from "../shared/protocol";
import { GameSim } from "../shared/gameSim";

const ALLOWED_MESSAGES = new Set<ClientMessageName>([
  "moveInput",
  "encounterReq",
  "encounterRes",
  "scareConfirm",
  "battleConfirm",
  "neiTap",
  "haqi",
  "laowu",
  "enhance",
  "attack",
  "grappleClick",
  "leave",
  "detach",
  "emote",
  "ping"
]);

type AnyMessage = Record<string, unknown>;

interface SessionLimiter {
  all: number[];
  channels: Map<string, number[]>;
}

function channelLimit(type: ClientMessageName): number {
  switch (type) {
    case "moveInput":
      return 25;
    case "neiTap":
      return 10;
    case "grappleClick":
      return 15;
    case "ping":
      return 2;
    default:
      return 20;
  }
}

function sanitizeName(value: unknown): string {
  const raw = typeof value === "string" ? value : "猫咪";
  const cleaned = raw.replace(/[\u0000-\u001f\u007f]/g, "").trim();
  return (cleaned || "猫咪").slice(0, C.NAME_MAX_LENGTH);
}

function isString(value: unknown, max = 200): value is string {
  return typeof value === "string" && value.length > 0 && value.length <= max;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

/**
 * 一间 8–16 人的房间。
 *
 * 本原型故意不使用 Colyseus 的 schema 自动同步，而是每 tick 为每个客户端
 * 手工构造带 AOI 过滤的 snapshot：这样 60m/65m 滞回、参与者强制可见、
 * 手算时间戳都可以完全控制。Colyseus 负责房间、WebSocket、重连与消息。
 */
export class CatFightRoom extends Room {
  private sim = new GameSim();
  private limiters = new Map<string, SessionLimiter>();
  private seqs = new Map<string, Map<string, number>>();

  override onCreate(): void {
    this.maxClients = C.ROOM_MAX_CLIENTS;
    this.autoDispose = true;
    this.patchRate = 50;

    this.onMessage("*", (client, rawType, message) => {
      try {
        this.handleMessage(client, rawType, message);
      } catch (err) {
        console.error("[catfight] message handler error", err);
      }
    });

    this.setSimulationInterval(() => {
      try {
        this.gameTick();
      } catch (err) {
        console.error("[catfight] tick error", err);
      }
    }, C.TICK_MS);
  }

  override onJoin(client: Client, options?: { name?: string }): void {
    const now = Date.now();
    const id = client.sessionId;
    this.limiters.set(id, { all: [], channels: new Map() });
    this.seqs.set(id, new Map());

    // 正常重连不会再次调用 onJoin（Colyseus 保留 sessionId）；这里主要处理首次加入。
    if (!this.sim.getPlayer(id)) {
      this.sim.addPlayer(id, sanitizeName(options?.name), now);
    } else {
      this.sim.setConnected(id, true, now);
    }

    // 首帧快照交给下一次 20Hz tick 发送：客户端通常要等 join() resolve 后
    // 才会注册 onMessage('snapshot')，这里立即发送会让 SDK 打印 "not registered" 警告。
    this.flushEvents();
  }

  override async onLeave(client: Client, consented?: boolean): Promise<void> {
    const id = client.sessionId;
    const now = Date.now();
    if (!this.sim.getPlayer(id)) {
      this.cleanupSession(id);
      return;
    }

    if (consented) {
      this.sim.removePlayer(id, now);
      this.cleanupSession(id);
      this.flushEvents();
      return;
    }

    // 非主动离开：给 5 秒重连窗口。玩法层的“缠斗 1 秒判负”由 GameSim 处理。
    this.sim.setConnected(id, false, now);
    this.flushEvents();
    try {
      const newClient = await this.allowReconnection(client, C.DISCONNECT_ENCOUNTER_GRACE_MS / 1000);
      const reconnectNow = Date.now();
      this.sim.setConnected(id, true, reconnectNow);
      // 发送当前状态，重连后包括倒计时、缠斗计数、控制等全部服务器权威值。
      this.sendSnapshot(newClient, reconnectNow);
      this.flushEvents();
    } catch {
      this.sim.removePlayer(id, Date.now());
      this.cleanupSession(id);
      this.flushEvents();
    }
  }

  private cleanupSession(id: string): void {
    this.limiters.delete(id);
    this.seqs.delete(id);
  }

  private sendSnapshot(client: Client, now: number): void {
    const id = client.sessionId;
    if (!this.sim.getPlayer(id)) return;
    const snapshot: SnapshotMessage = this.sim.snapshotFor(id, now);
    client.send("snapshot", snapshot);
  }

  private gameTick(): void {
    const now = Date.now();
    this.sim.tick(now);
    this.flushEvents();

    for (const client of this.clients) {
      if (!this.sim.getPlayer(client.sessionId)) continue;
      try {
        client.send("snapshot", this.sim.snapshotFor(client.sessionId, now));
      } catch (err) {
        console.error("[catfight] snapshot send failed", err);
      }
    }
  }

  private flushEvents(): void {
    const events = this.sim.drainEvents();
    if (events.length === 0) return;

    const clients = new Map<string, Client>();
    for (const client of this.clients) {
      if (this.sim.getPlayer(client.sessionId)) clients.set(client.sessionId, client);
    }

    for (const event of events) {
      const recipients = new Set<string>();

      if (event.to) {
        for (const id of event.to) {
          if (clients.has(id)) recipients.add(id);
        }
      } else if (event.x !== undefined && event.y !== undefined) {
        for (const [id, client] of clients) {
          const player = this.sim.getPlayer(id);
          if (!player) continue;
          const dx = player.x - event.x;
          const dy = player.y - event.y;
          if (dx * dx + dy * dy <= C.EVENT_AOI_RADIUS * C.EVENT_AOI_RADIUS) {
            recipients.add(id);
          }
        }
      } else {
        for (const id of clients.keys()) recipients.add(id);
      }

      const publicEvent: ServerEvent = { ...event };
      delete publicEvent.to;
      for (const id of recipients) {
        const client = clients.get(id);
        if (!client) continue;
        try {
          client.send("event", publicEvent);
        } catch (err) {
          console.error("[catfight] event send failed", err);
        }
      }
    }
  }

  private checkRateLimit(id: string, type: ClientMessageName, now: number): boolean {
    let limiter = this.limiters.get(id);
    if (!limiter) {
      limiter = { all: [], channels: new Map() };
      this.limiters.set(id, limiter);
    }
    const cutoff = now - 1000;
    const prune = (arr: number[]): void => {
      while (arr.length > 0 && arr[0] <= cutoff) arr.shift();
    };
    prune(limiter.all);
    const channel = limiter.channels.get(type) ?? [];
    prune(channel);
    limiter.channels.set(type, channel);

    if (limiter.all.length >= 60) return false;
    if (channel.length >= channelLimit(type)) return false;
    limiter.all.push(now);
    channel.push(now);
    return true;
  }

  private checkSeq(id: string, type: ClientMessageName, seq: unknown): boolean {
    if (typeof seq !== "number" || !Number.isSafeInteger(seq) || seq <= 0) return false;
    let perSession = this.seqs.get(id);
    if (!perSession) {
      perSession = new Map();
      this.seqs.set(id, perSession);
    }
    const last = perSession.get(type) ?? 0;
    if (seq <= last) return false;
    perSession.set(type, seq);
    return true;
  }

  private handleMessage(client: Client, rawType: unknown, rawMessage: unknown): void {
    if (typeof rawType !== "string") return;
    const type = rawType as ClientMessageName;
    if (!ALLOWED_MESSAGES.has(type)) return;
    if (typeof rawMessage !== "object" || rawMessage === null) return;
    const message = rawMessage as AnyMessage;
    const id = client.sessionId;
    if (!this.sim.getPlayer(id)) return;
    const now = Date.now();

    if (!this.checkRateLimit(id, type, now)) return;

    if (type === "ping") {
      if (!isFiniteNumber(message.clientTime)) return;
      client.send("pong", { clientTime: message.clientTime, serverTime: now });
      return;
    }

    if (!this.checkSeq(id, type, message.seq)) return;

    switch (type) {
      case "moveInput": {
        if (!isFiniteNumber(message.x) || !isFiniteNumber(message.y)) return;
        this.sim.setMoveInput(id, message.x, message.y, now);
        break;
      }
      case "encounterReq": {
        if (!isString(message.targetId, 100)) return;
        this.sim.interact(id, message.targetId, now);
        break;
      }
      case "encounterRes": {
        if (!isString(message.encounterId, 100) || typeof message.accept !== "boolean") return;
        this.sim.encounterRes(id, message.encounterId, message.accept, now);
        break;
      }
      case "scareConfirm": {
        if (!isString(message.encounterId, 100)) return;
        this.sim.scareConfirm(id, message.encounterId, now);
        break;
      }
      case "battleConfirm": {
        if (!isString(message.encounterId, 100)) return;
        this.sim.battleConfirm(id, message.encounterId, now);
        break;
      }
      case "neiTap": {
        this.sim.neiTap(id, now);
        break;
      }
      case "haqi": {
        this.sim.haqi(id, now);
        break;
      }
      case "laowu": {
        this.sim.laowu(id, now);
        break;
      }
      case "enhance": {
        if (!isFiniteNumber(message.tier)) return;
        this.sim.enhance(id, message.tier, now);
        break;
      }
      case "attack": {
        if (message.type !== "light" && message.type !== "heavy") return;
        if (!isFiniteNumber(message.dirX) || !isFiniteNumber(message.dirY)) return;
        const eventTime = this.sanitizeClientTime(message.clientTime, now) ?? now;
        this.sim.attack(id, message.type, message.dirX, message.dirY, now, eventTime);
        break;
      }
      case "grappleClick": {
        if (!isString(message.grappleId, 100) || !isFiniteNumber(message.clientTime)) return;
        if (typeof message.seq !== "number") return;
        const clientTime = this.sanitizeClientTime(message.clientTime, now);
        if (clientTime === undefined) return;
        this.sim.grappleClick(id, message.grappleId, message.seq, clientTime, now);
        break;
      }
      case "leave": {
        this.sim.leave(id, now);
        break;
      }
      case "detach": {
        this.sim.detach(id, now);
        break;
      }
      case "emote": {
        if (!isString(message.text, C.EMOTE_MAX_LENGTH)) return;
        this.sim.emote(id, message.text, now);
        break;
      }
      default:
        return;
    }

    this.flushEvents();
  }

  private sanitizeClientTime(value: unknown, now: number): number | undefined {
    if (!isFiniteNumber(value)) return undefined;
    if (Math.abs(value - now) > C.CLIENT_TIME_TOLERANCE_MS) return undefined;
    return value;
  }
}
