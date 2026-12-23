import { Room, type Client } from "@colyseus/core";
import { GARDEN_RULES, attackDamage, clamp, grappleResolve } from "../client/src/garden/rules";
import { generateRoomCode, registerRoomCode, unregisterRoomCode } from "./roomCodes";
import {
  GARDEN3D_MAX_CLIENTS,
  type Garden3DActionMessage,
  type Garden3DEvent,
  type Garden3DPong,
  type Garden3DPressMessage,
  type Garden3DSnapshot,
  type Garden3DMoveMessage,
  type NetActionType,
  type NetAppearance,
  type NetBattleSnapshot,
  type NetPlayerSnapshot,
  type NetPlayerState
} from "../shared/garden3d";

/**
 * 《幸福花园》3D 联机房间（garden3d）：
 * - 服务器权威：移动步长校验、1 秒对视开战、Q/C/G/X/F/T、缠斗、逃跑、倒地与复活；
 * - 支持同房间多场同时进行的 1v1（最多 12 人）；
 * - 走消息快照（snapshot / event）而不是 schema，和旧 2D 房间一致，方便手算时间与事件。
 */

const BOUNDS = 84.5;
const MOVE_MAX_STEP = 3.2; // 单条 move 消息最大位移（正常客户端 15Hz × ~4.3m/s ≈ 0.3m）
const STAND_STILL_MS = 180;
/** 快照发送间隔：逻辑仍 30Hz 模拟，但只以约 10Hz 下发，公网隧道下带宽/抖动小很多。 */
const SNAPSHOT_INTERVAL_MS = 90;
/** moving 的粘滞时间：网络抖动时避免 walk / idle 姿势频闪。 */
const MOVING_HOLD_MS = 320;
const SPAWN_X = 0;
const SPAWN_Z = 36.5;

interface PlayerRec {
  id: string;
  name: string;
  title: string;
  appearance: NetAppearance;
  x: number;
  z: number;
  yaw: number;
  moving: boolean;
  lastMovedAt: number;
  state: NetPlayerState;
  opponentId: string | null;
  downUntil: number;
  gazeLockUntil: number;
  fHolding: boolean;
  fHold: number;
  escapeHolding: boolean;
  escapeHeld: number;
}

interface ActionRec {
  type: NetActionType;
  t: number;
  duration: number;
  windup: number;
  resolved: boolean;
}

interface FighterRec {
  hp: number;
  morale: number;
  action: ActionRec | null;
  stagger: number;
  counterReady: number;
  cooldowns: { q: number; c: number; g: number; x: number };
}

interface GrappleRec {
  t: number;
  aClicks: number;
  bClicks: number;
  lastA: number;
  lastB: number;
}

interface BattleRec {
  id: string;
  a: string;
  b: string;
  fa: FighterRec;
  fb: FighterRec;
  grapple: GrappleRec | null;
  grappleCooldown: number;
  finishing: { winnerId: string; loserId: string; outcome: "win" | "escape"; timer: number } | null;
}

interface SessionLimiter {
  counts: Map<string, number[]>;
}

const LIMITS: Record<string, number> = { move: 46, action: 18, f: 36, t: 24, ping: 3 };

function sanitizeName(value: unknown): string {
  const raw = typeof value === "string" ? value : "猫咪";
  const cleaned = raw.replace(/[\u0000-\u001f\u007f]/g, "").trim();
  return (cleaned || "猫咪").slice(0, 8);
}

function sanitizeTitle(value: unknown): string {
  const raw = typeof value === "string" ? value : "联机猫";
  const cleaned = raw.replace(/[\u0000-\u001f\u007f]/g, "").trim();
  return (cleaned || "联机猫").slice(0, 24);
}

function isNum(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function sanitizeAppearance(raw: unknown): NetAppearance {
  const src = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const hex = (value: unknown, fallback: string): string => (typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value) ? value : fallback);
  const pick = (value: unknown, allowed: string[], fallback: string): string =>
    typeof value === "string" && allowed.includes(value) ? value : fallback;
  return {
    fur: hex(src.fur, "#e89a52"),
    eye: hex(src.eye, "#e8b53f"),
    pattern: pick(src.pattern, ["tabby", "cow", "calico", "solid"], "tabby"),
    accessory: pick(src.accessory, ["none", "collar", "strawhat", "sunglasses", "backpack", "scarf"], "none"),
    tail: pick(src.tail, ["long", "short"], "long"),
    ears: pick(src.ears, ["normal", "tall"], "normal"),
    size: isNum(src.size) ? clamp(src.size, 0.85, 1.15) : 1
  };
}

function makeFighter(): FighterRec {
  return {
    hp: GARDEN_RULES.maxHp,
    morale: 0,
    action: null,
    stagger: 0,
    counterReady: 0,
    cooldowns: { q: 0, c: 0, g: 0, x: 0 }
  };
}

function round(value: number, digits = 3): number {
  const p = 10 ** digits;
  return Math.round(value * p) / p;
}

export class Garden3DRoom extends Room {
  private readonly players = new Map<string, PlayerRec>();
  private readonly battles = new Map<string, BattleRec>();
  private readonly gazeAcc = new Map<string, number>();
  private readonly limiters = new Map<string, SessionLimiter>();
  private readonly pendingToasts: string[] = [];
  private lastTickAt = Date.now();
  private lastSnapshotAt = 0;
  /** 每个客户端已经下发过外观的玩家 id，避免每帧重复下发外观字符串。 */
  private readonly appearanceSent = new Map<string, Set<string>>();
  private battleSeq = 0;
  private roomCode = "";

  override onCreate(): void {
    this.maxClients = GARDEN3D_MAX_CLIENTS;
    this.autoDispose = true;
    this.roomCode = generateRoomCode();
    registerRoomCode(this.roomCode, this.roomId);

    this.onMessage("move", (client, message: Garden3DMoveMessage) => this.guarded(client, "move", () => this.onMove(client, message)));
    this.onMessage("action", (client, message: Garden3DActionMessage) => this.guarded(client, "action", () => this.onAction(client, message)));
    this.onMessage("f", (client, message: Garden3DPressMessage) => this.guarded(client, "f", () => this.onF(client, message)));
    this.onMessage("t", (client, message: Garden3DPressMessage) => this.guarded(client, "t", () => this.onT(client, message)));
    this.onMessage("ping", (client, message: { clientTime?: number }) => {
      const pong: Garden3DPong = { clientTime: isNum(message?.clientTime) ? message.clientTime : 0, serverTime: Date.now() };
      client.send("pong", pong);
    });

    this.setSimulationInterval(() => {
      try {
        this.tick();
      } catch (err) {
        console.error("[garden3d] tick error", err);
      }
    }, 33);
  }

  override onJoin(client: Client, options?: { name?: string; title?: string; appearance?: unknown }): void {
    const now = Date.now();
    const id = client.sessionId;
    this.limiters.set(id, { counts: new Map() });
    this.appearanceSent.set(id, new Set());
    const player: PlayerRec = {
      id,
      name: sanitizeName(options?.name),
      title: sanitizeTitle(options?.title),
      appearance: sanitizeAppearance(options?.appearance),
      x: SPAWN_X + (Math.random() - 0.5) * 3.2,
      z: SPAWN_Z + (Math.random() - 0.5) * 2.0,
      yaw: Math.PI,
      moving: false,
      lastMovedAt: now,
      state: "explore",
      opponentId: null,
      downUntil: 0,
      gazeLockUntil: 0,
      fHolding: false,
      fHold: 0,
      escapeHolding: false,
      escapeHeld: 0
    };
    this.players.set(id, player);
    this.pendingToasts.push(`${player.name} 来到了幸福花园`);
  }

  override onDispose(): void {
    unregisterRoomCode(this.roomCode);
  }

  override onLeave(client: Client, _consented?: boolean): void {
    const id = client.sessionId;
    const player = this.players.get(id);
    this.limiters.delete(id);
    this.appearanceSent.delete(id);
    for (const sent of this.appearanceSent.values()) sent.delete(id);
    if (!player) return;
    const now = Date.now();
    const battle = this.battleOf(id);
    if (battle) {
      const otherId = battle.a === id ? battle.b : battle.a;
      this.battles.delete(battle.id);
      const other = this.players.get(otherId);
      if (other) {
        other.state = "explore";
        other.opponentId = null;
        other.gazeLockUntil = now + 2000;
        other.fHolding = false;
        other.fHold = 0;
        other.escapeHolding = false;
        other.escapeHeld = 0;
      }
      this.broadcast("event", { kind: "battle_end", winnerId: otherId, loserId: id, outcome: "win" } satisfies Garden3DEvent);
    }
    this.players.delete(id);
    for (const key of [...this.gazeAcc.keys()]) {
      if (key.split("|").includes(id)) this.gazeAcc.delete(key);
    }
    this.pendingToasts.push(`${player.name} 离开了幸福花园`);
  }

  // ------------------------------------------------------------ 消息入口

  private guarded(client: Client, channel: string, run: () => void): void {
    const limiter = this.limiters.get(client.sessionId);
    if (!limiter) return;
    const now = Date.now();
    const stamps = limiter.counts.get(channel) ?? [];
    while (stamps.length && now - stamps[0] > 1000) stamps.shift();
    if (stamps.length >= (LIMITS[channel] ?? 20)) return;
    stamps.push(now);
    limiter.counts.set(channel, stamps);
    try {
      run();
    } catch (err) {
      console.error("[garden3d] message error", channel, err);
    }
  }

  private onMove(client: Client, message: Garden3DMoveMessage): void {
    const player = this.players.get(client.sessionId);
    if (!player || !message) return;
    if (typeof message.title === "string" && message.title.trim()) player.title = sanitizeTitle(message.title);
    if (player.state !== "explore") return;
    if (!isNum(message.x) || !isNum(message.z) || !isNum(message.yaw)) return;

    const dx = clamp(message.x, -BOUNDS, BOUNDS) - player.x;
    const dz = clamp(message.z, -BOUNDS, BOUNDS) - player.z;
    const dist = Math.hypot(dx, dz);
    const step = dist > MOVE_MAX_STEP ? MOVE_MAX_STEP / dist : 1;
    const nx = player.x + dx * step;
    const nz = player.z + dz * step;
    const moved = Math.hypot(nx - player.x, nz - player.z);
    player.x = nx;
    player.z = nz;
    player.yaw = Math.atan2(Math.sin(message.yaw), Math.cos(message.yaw));
    player.moving = Boolean(message.moving);
    if (moved > 0.01 || message.moving) player.lastMovedAt = Date.now();
  }

  private onAction(client: Client, message: Garden3DActionMessage): void {
    const player = this.players.get(client.sessionId);
    const action = message?.action;
    if (!player || (action !== "q" && action !== "c" && action !== "g" && action !== "x")) return;
    const battle = this.battleOf(player.id);
    if (!battle || battle.finishing || battle.grapple) return;
    const now = Date.now();
    if (action === "x") this.startX(battle, player.id, now);
    else this.startCast(battle, player.id, action);
  }

  private onF(client: Client, message: Garden3DPressMessage): void {
    const player = this.players.get(client.sessionId);
    if (!player || !message) return;
    const battle = this.battleOf(player.id);
    if (!battle || battle.finishing) return;
    if (message.down) {
      if (battle.grapple) {
        this.registerGrappleClick(battle, player.id);
        return;
      }
      if (!player.fHolding) {
        player.fHolding = true;
        player.fHold = 0;
      }
      return;
    }
    if (battle.grapple || !player.fHolding) return;
    const held = player.fHold;
    player.fHolding = false;
    player.fHold = 0;
    if (held < 0.42) this.startAttack(battle, player.id);
  }

  private onT(client: Client, message: Garden3DPressMessage): void {
    const player = this.players.get(client.sessionId);
    if (!player || !message) return;
    const battle = this.battleOf(player.id);
    if (!battle || battle.finishing) return;
    if (message.down) {
      if (battle.grapple) return;
      player.escapeHolding = true;
      player.escapeHeld = 0;
      // 长按逃跑会打断自己的读条（本地版同规则）。
      const f = this.fighterOf(battle, player.id);
      if (f && f.action && (f.action.type === "q" || f.action.type === "c" || f.action.type === "g")) f.action = null;
    } else {
      player.escapeHolding = false;
      player.escapeHeld = 0;
    }
  }

  // ------------------------------------------------------------ 战斗核心

  private battleOf(playerId: string): BattleRec | null {
    for (const battle of this.battles.values()) {
      if (battle.a === playerId || battle.b === playerId) return battle;
    }
    return null;
  }

  private fighterOf(battle: BattleRec, playerId: string): FighterRec | null {
    if (battle.a === playerId) return battle.fa;
    if (battle.b === playerId) return battle.fb;
    return null;
  }

  private otherIdOf(battle: BattleRec, playerId: string): string {
    return battle.a === playerId ? battle.b : battle.a;
  }

  private otherFighter(battle: BattleRec, playerId: string): FighterRec {
    return battle.a === playerId ? battle.fb : battle.fa;
  }

  private playerIdByFighter(battle: BattleRec, fighter: FighterRec): string {
    return fighter === battle.fa ? battle.a : battle.b;
  }

  private isCast(action: ActionRec | null): action is ActionRec {
    return Boolean(action && (action.type === "q" || action.type === "c" || action.type === "g"));
  }

  private isHahakiActive(fighter: FighterRec): boolean {
    const action = fighter.action;
    if (!action || action.type !== "x") return false;
    const ms = action.t * 1000;
    return ms >= GARDEN_RULES.x.activeStartMs && ms <= GARDEN_RULES.x.activeEndMs;
  }

  private startCast(battle: BattleRec, playerId: string, type: "q" | "c" | "g"): boolean {
    const f = this.fighterOf(battle, playerId);
    const other = this.otherFighter(battle, playerId);
    if (!f || battle.finishing || battle.grapple) return false;
    if (f.action || f.stagger > 0 || f.cooldowns[type] > 0) return false;
    if (type !== "g" && f.morale >= GARDEN_RULES.maxMorale) return false;
    if (type === "g" && f.hp >= GARDEN_RULES.maxHp) return false;
    const rule = type === "q" ? GARDEN_RULES.q : type === "c" ? GARDEN_RULES.c : GARDEN_RULES.g;
    f.action = { type, t: 0, duration: rule.castMs / 1000, windup: 0, resolved: false };
    f.cooldowns[type] = rule.cooldownMs / 1000;
    this.resetEscape(playerId);
    this.broadcast("event", { kind: "cast_start", actorId: playerId, action: type } satisfies Garden3DEvent);
    if (this.isHahakiActive(other)) this.hahakiSuccess(battle, this.otherIdOf(battle, playerId), playerId);
    return true;
  }

  private startX(battle: BattleRec, playerId: string, _now: number): boolean {
    const f = this.fighterOf(battle, playerId);
    if (!f || battle.finishing || battle.grapple) return false;
    if (f.action || f.stagger > 0 || f.cooldowns.x > 0) return false;
    f.action = { type: "x", t: 0, duration: GARDEN_RULES.x.totalMs / 1000, windup: 0, resolved: false };
    f.cooldowns.x = GARDEN_RULES.x.cooldownMs / 1000;
    this.resetEscape(playerId);
    this.broadcast("event", { kind: "cast_start", actorId: playerId, action: "x" } satisfies Garden3DEvent);
    const otherAction = this.otherFighter(battle, playerId).action;
    if (otherAction && (otherAction.type === "q" || otherAction.type === "c" || otherAction.type === "g")) {
      this.hahakiSuccess(battle, playerId, this.otherIdOf(battle, playerId));
    }
    return true;
  }

  private startAttack(battle: BattleRec, playerId: string): boolean {
    const f = this.fighterOf(battle, playerId);
    if (!f || battle.finishing || battle.grapple) return false;
    if (f.action || f.stagger > 0) return false;
    const heavy = f.counterReady > 0;
    const rule = GARDEN_RULES.attack;
    const windup = (heavy ? rule.heavyWindupMs : rule.lightWindupMs) / 1000;
    const recovery = (heavy ? rule.heavyRecoveryMs : rule.lightRecoveryMs) / 1000;
    f.action = { type: heavy ? "heavy" : "attack", t: 0, duration: windup + recovery, windup, resolved: false };
    if (heavy) f.counterReady = 0;
    this.resetEscape(playerId);
    this.broadcast("event", { kind: "cast_start", actorId: playerId, action: heavy ? "heavy" : "attack" } satisfies Garden3DEvent);
    return true;
  }

  private resetEscape(playerId: string): void {
    const player = this.players.get(playerId);
    if (!player) return;
    player.escapeHolding = false;
    player.escapeHeld = 0;
  }

  private hahakiSuccess(battle: BattleRec, defenderId: string, attackerId: string): void {
    const defender = this.fighterOf(battle, defenderId);
    const attacker = this.fighterOf(battle, attackerId);
    if (!defender || !attacker) return;
    const action = attacker.action;
    if (!action) return;
    if (action.type !== "q" && action.type !== "c" && action.type !== "g" && action.type !== "attack" && action.type !== "heavy") return;
    attacker.action = null;
    attacker.stagger = Math.max(attacker.stagger, GARDEN_RULES.x.staggerMs / 1000);
    attacker.counterReady = 0;
    defender.counterReady = GARDEN_RULES.x.counterWindowMs / 1000;
    defender.morale = clamp(defender.morale + GARDEN_RULES.x.moraleGain, 0, GARDEN_RULES.maxMorale);
    this.resetEscape(attackerId);
    const attackerPlayer = this.players.get(attackerId);
    if (attackerPlayer) {
      attackerPlayer.fHolding = false;
      attackerPlayer.fHold = 0;
    }
    this.broadcast("event", { kind: "haha", actorId: defenderId, targetId: attackerId } satisfies Garden3DEvent);
  }

  private startGrapple(battle: BattleRec, _now: number): void {
    const a = this.players.get(battle.a);
    const b = this.players.get(battle.b);
    if (!a || !b) return;
    battle.fa.action = null;
    battle.fb.action = null;
    battle.grapple = { t: 0, aClicks: 0, bClicks: 0, lastA: -99, lastB: -99 };
    a.fHolding = false;
    a.fHold = 0;
    b.fHolding = false;
    b.fHold = 0;
    this.resetEscape(a.id);
    this.resetEscape(b.id);
    this.broadcast("event", { kind: "grapple_start", actorId: a.id, targetId: b.id } satisfies Garden3DEvent);
  }

  private registerGrappleClick(battle: BattleRec, playerId: string): void {
    const grapple = battle.grapple;
    const player = this.players.get(playerId);
    if (!grapple || !player || battle.finishing) return;
    const now = Date.now();
    const minInterval = GARDEN_RULES.grapple.minClickIntervalMs;
    const isA = battle.a === playerId;
    const clicks = isA ? grapple.aClicks : grapple.bClicks;
    const last = isA ? grapple.lastA : grapple.lastB;
    if (clicks >= GARDEN_RULES.grapple.maxClicks) return;
    if (now - last < minInterval) return;
    if (isA) {
      grapple.lastA = now;
      grapple.aClicks += 1;
    } else {
      grapple.lastB = now;
      grapple.bClicks += 1;
    }
  }

  private advanceAction(battle: BattleRec, attackerId: string, fighter: FighterRec, defender: FighterRec, dt: number): void {
    const action = fighter.action;
    if (!action) return;
    action.t += dt;
    if (action.type === "q" || action.type === "c" || action.type === "g") {
      if (!action.resolved && action.t >= action.duration) {
        action.resolved = true;
        fighter.action = null;
        if (action.type === "q" || action.type === "c") {
          const gain = action.type === "q" ? GARDEN_RULES.q.morale : GARDEN_RULES.c.morale;
          fighter.morale = clamp(fighter.morale + gain, 0, GARDEN_RULES.maxMorale);
          this.broadcast("event", { kind: "cast_done", actorId: attackerId, action: action.type, gain } satisfies Garden3DEvent);
        } else {
          const before = fighter.hp;
          fighter.hp = Math.min(GARDEN_RULES.maxHp, fighter.hp + GARDEN_RULES.g.heal);
          const healed = Math.round(fighter.hp - before);
          this.broadcast("event", { kind: "heal", actorId: attackerId, amount: healed } satisfies Garden3DEvent);
        }
      }
      return;
    }
    if (action.type === "attack" || action.type === "heavy") {
      if (!action.resolved && action.t >= action.windup) {
        action.resolved = true;
        this.resolveHit(battle, attackerId, fighter, defender, action);
        if (fighter.action !== action) return;
      }
      if (fighter.action === action && action.t >= action.duration) fighter.action = null;
      return;
    }
    if (action.t >= action.duration) fighter.action = null;
  }

  private resolveHit(battle: BattleRec, attackerId: string, attacker: FighterRec, defender: FighterRec, action: ActionRec): void {
    if (battle.finishing) return;
    const defenderId = this.otherIdOf(battle, attackerId);
    if (this.isHahakiActive(defender)) {
      this.hahakiSuccess(battle, defenderId, attackerId);
      return;
    }
    const crit = attacker.morale >= GARDEN_RULES.maxMorale;
    const heavy = action.type === "heavy";
    const damage = attackDamage(attacker.morale, { heavy, crit });
    defender.hp = Math.max(0, defender.hp - damage);
    if (defender.action) {
      if (defender.action.type === "q" || defender.action.type === "c" || defender.action.type === "g") {
        // 读条被拍断：不结算士气 / 回血。
      }
      defender.action = null;
    }
    defender.stagger = Math.max(defender.stagger, GARDEN_RULES.hitStaggerMs / 1000);
    // 类魂式“架势/精力”消耗：满士气暴击清空；其余攻击命中后按轻/重扣士气。
    if (crit) attacker.morale = 0;
    else {
      const cost = heavy ? GARDEN_RULES.attack.heavyMoraleCost : GARDEN_RULES.attack.lightMoraleCost;
      attacker.morale = clamp(attacker.morale - cost, 0, GARDEN_RULES.maxMorale);
    }
    this.resetEscape(defenderId);
    const defenderPlayer = this.players.get(defenderId);
    if (defenderPlayer) {
      defenderPlayer.fHolding = false;
      defenderPlayer.fHold = 0;
    }
    this.broadcast("event", {
      kind: "hit",
      actorId: attackerId,
      targetId: defenderId,
      damage,
      crit,
      heavy
    } satisfies Garden3DEvent);
    if (defender.hp <= 0) this.beginFinish(battle, attackerId, defenderId, "win");
  }

  private resolveGrapple(battle: BattleRec): void {
    const grapple = battle.grapple;
    if (!grapple) return;
    const aClicks = grapple.aClicks;
    const bClicks = grapple.bClicks;
    battle.grapple = null;
    battle.grappleCooldown = 1.4;
    battle.fa.action = null;
    battle.fb.action = null;
    const result = grappleResolve(aClicks, bClicks);
    if (result.winner === "draw") {
      battle.fa.stagger = Math.max(battle.fa.stagger, 0.35);
      battle.fb.stagger = Math.max(battle.fb.stagger, 0.35);
      this.broadcast("event", { kind: "grapple_end", tie: true, aClicks, bClicks } satisfies Garden3DEvent);
      return;
    }
    const winnerId = result.winner === "self" ? battle.a : battle.b;
    const loserId = result.winner === "self" ? battle.b : battle.a;
    const winner = this.fighterOf(battle, winnerId);
    const loser = this.fighterOf(battle, loserId);
    if (!winner || !loser) return;
    loser.hp = Math.max(0, loser.hp - result.damage);
    loser.stagger = Math.max(loser.stagger, GARDEN_RULES.grapple.loserStaggerMs / 1000);
    winner.morale = clamp(winner.morale + GARDEN_RULES.grapple.winnerMorale, 0, GARDEN_RULES.maxMorale);
    const winnerPlayer = this.players.get(winnerId);
    const loserPlayer = this.players.get(loserId);
    if (winnerPlayer) {
      winnerPlayer.fHolding = false;
      winnerPlayer.fHold = 0;
    }
    if (loserPlayer) {
      loserPlayer.fHolding = false;
      loserPlayer.fHold = 0;
      loserPlayer.escapeHolding = false;
      loserPlayer.escapeHeld = 0;
    }
    this.broadcast("event", {
      kind: "grapple_end",
      winnerId,
      loserId,
      damage: result.damage,
      aClicks,
      bClicks,
      tie: false
    } satisfies Garden3DEvent);
    if (loser.hp <= 0) this.beginFinish(battle, winnerId, loserId, "win");
  }

  private beginFinish(battle: BattleRec, winnerId: string, loserId: string, outcome: "win" | "escape"): void {
    if (battle.finishing) return;
    battle.finishing = { winnerId, loserId, outcome, timer: 0.85 };
    battle.grapple = null;
    battle.fa.action = null;
    battle.fb.action = null;
    for (const id of [battle.a, battle.b]) {
      const p = this.players.get(id);
      if (p) {
        p.fHolding = false;
        p.fHold = 0;
        p.escapeHolding = false;
        p.escapeHeld = 0;
      }
    }
    this.broadcast("event", { kind: "finish_start", winnerId, loserId, outcome } satisfies Garden3DEvent);
  }

  private completeBattle(battle: BattleRec, now: number): void {
    const fin = battle.finishing;
    this.battles.delete(battle.id);
    if (!fin) return;
    const winner = this.players.get(fin.winnerId);
    const loser = this.players.get(fin.loserId);
    for (const p of [winner, loser]) {
      if (!p) continue;
      p.opponentId = null;
      p.gazeLockUntil = now + GARDEN_RULES.battleCooldownMs;
      p.fHolding = false;
      p.fHold = 0;
      p.escapeHolding = false;
      p.escapeHeld = 0;
    }
    if (winner) {
      winner.state = "explore";
      winner.moving = false;
      winner.lastMovedAt = now;
    }
    if (loser) {
      if (fin.outcome === "escape") {
        // 逃跑成功：回到探索（掉面子由客户端根据 battle_end 事件处理）。
        loser.state = "explore";
        loser.gazeLockUntil = now + 1500;
      } else {
        loser.state = "down";
        loser.downUntil = now + 2800;
      }
      loser.moving = false;
    }
    this.broadcast("event", {
      kind: "battle_end",
      winnerId: fin.winnerId,
      loserId: fin.loserId,
      outcome: fin.outcome
    } satisfies Garden3DEvent);
  }

  private tickBattle(battle: BattleRec, dt: number, now: number): void {
    if (battle.finishing) {
      battle.finishing.timer -= dt;
      if (battle.finishing.timer <= 0) this.completeBattle(battle, now);
      return;
    }
    const pa = this.players.get(battle.a);
    const pb = this.players.get(battle.b);
    if (!pa || !pb || pa.opponentId !== battle.b || pb.opponentId !== battle.a) {
      // 玩家掉线等异常：直接结束。
      this.battles.delete(battle.id);
      for (const p of [pa, pb]) {
        if (p && p.state === "battle") {
          p.state = "explore";
          p.opponentId = null;
        }
      }
      return;
    }

    battle.grappleCooldown = Math.max(0, battle.grappleCooldown - dt);
    for (const f of [battle.fa, battle.fb]) {
      f.stagger = Math.max(0, f.stagger - dt);
      f.counterReady = Math.max(0, f.counterReady - dt);
      f.cooldowns.q = Math.max(0, f.cooldowns.q - dt);
      f.cooldowns.c = Math.max(0, f.cooldowns.c - dt);
      f.cooldowns.g = Math.max(0, f.cooldowns.g - dt);
      f.cooldowns.x = Math.max(0, f.cooldowns.x - dt);
    }

    if (battle.grapple) {
      battle.grapple.t += dt;
      if (battle.grapple.t >= GARDEN_RULES.grapple.durationMs / 1000) this.resolveGrapple(battle);
      return;
    }

    this.advanceAction(battle, battle.a, battle.fa, battle.fb, dt);
    if (battle.finishing) return;
    this.advanceAction(battle, battle.b, battle.fb, battle.fa, dt);
    if (battle.finishing) return;

    // 哈气窗口内，对手正在读条的老吴 / 内个 / 口香糖直接被打断。
    if (this.isCast(battle.fa.action) && this.isHahakiActive(battle.fb)) {
      this.hahakiSuccess(battle, battle.b, battle.a);
    } else if (this.isCast(battle.fb.action) && this.isHahakiActive(battle.fa)) {
      this.hahakiSuccess(battle, battle.a, battle.b);
    }
    if (battle.finishing || battle.grapple) return;

    // 长按 F 举爪 → 缠斗。
    for (const [id, f, other] of [
      [battle.a, battle.fa, battle.fb],
      [battle.b, battle.fb, battle.fa]
    ] as [string, FighterRec, FighterRec][]) {
      const player = this.players.get(id);
      if (!player) continue;
      if (player.fHolding && f.action === null && f.stagger <= 0) {
        player.fHold += dt;
        if (player.fHold >= GARDEN_RULES.grapple.holdMs / 1000) {
          const otherId = this.otherIdOf(battle, id);
          const otherPlayer = this.players.get(otherId);
          const canGrab =
            battle.grappleCooldown <= 0 &&
            !battle.grapple &&
            f.stagger <= 0 &&
            other.stagger <= 0 &&
            !this.isHahakiActive(other) &&
            Boolean(otherPlayer) &&
            otherPlayer?.state === "battle";
          if (canGrab) {
            this.startGrapple(battle, now);
            return;
          }
        }
      }
    }

    // 长按 T 逃跑：受击（硬直）打断。
    for (const [id, f] of [
      [battle.a, battle.fa],
      [battle.b, battle.fb]
    ] as [string, FighterRec][]) {
      const player = this.players.get(id);
      if (!player || !player.escapeHolding) {
        if (player) player.escapeHeld = 0;
        continue;
      }
      if (f.stagger > 0 || battle.grapple) {
        player.escapeHolding = false;
        player.escapeHeld = 0;
        continue;
      }
      player.escapeHeld += dt;
      if (player.escapeHeld >= GARDEN_RULES.escapeHoldMs / 1000) {
        this.beginFinish(battle, this.otherIdOf(battle, id), id, "escape");
        return;
      }
    }
  }

  // ------------------------------------------------------------ 对视开战 / 复活 / 快照

  private startBattle(aId: string, bId: string, now: number): void {
    const a = this.players.get(aId);
    const b = this.players.get(bId);
    if (!a || !b || a.state !== "explore" || b.state !== "explore") return;
    let dx = b.x - a.x;
    let dz = b.z - a.z;
    let dist = Math.hypot(dx, dz);
    if (dist < 0.2) {
      dx = Math.sin(a.yaw);
      dz = Math.cos(a.yaw);
      dist = 1;
    }
    const dirX = dx / dist;
    const dirZ = dz / dist;
    const midX = (a.x + b.x) / 2;
    const midZ = (a.z + b.z) / 2;
    const separation = 2.7;
    const ax = clamp(midX - dirX * (separation / 2), -BOUNDS, BOUNDS);
    const az = clamp(midZ - dirZ * (separation / 2), -BOUNDS, BOUNDS);
    const bx = clamp(midX + dirX * (separation / 2), -BOUNDS, BOUNDS);
    const bz = clamp(midZ + dirZ * (separation / 2), -BOUNDS, BOUNDS);
    a.x = ax;
    a.z = az;
    b.x = bx;
    b.z = bz;
    a.yaw = Math.atan2(b.x - a.x, b.z - a.z);
    b.yaw = Math.atan2(a.x - b.x, a.z - b.z);
    a.moving = false;
    b.moving = false;
    a.state = "battle";
    b.state = "battle";
    a.opponentId = b.id;
    b.opponentId = a.id;
    a.lastMovedAt = now;
    b.lastMovedAt = now;
    for (const p of [a, b]) {
      p.fHolding = false;
      p.fHold = 0;
      p.escapeHolding = false;
      p.escapeHeld = 0;
      p.gazeLockUntil = 0;
    }
    const battle: BattleRec = {
      id: `b${++this.battleSeq}`,
      a: a.id,
      b: b.id,
      fa: makeFighter(),
      fb: makeFighter(),
      grapple: null,
      grappleCooldown: 0,
      finishing: null
    };
    this.battles.set(battle.id, battle);
    for (const key of [...this.gazeAcc.keys()]) {
      if (key.includes(a.id) || key.includes(b.id)) this.gazeAcc.delete(key);
    }
    this.broadcast("event", { kind: "battle_start", actorId: a.id, targetId: b.id } satisfies Garden3DEvent);
  }

  private updateGaze(now: number, dt: number): void {
    const eligible: PlayerRec[] = [];
    for (const p of this.players.values()) {
      if (p.state !== "explore" || p.opponentId !== null) continue;
      if (p.gazeLockUntil > now) continue;
      if (p.moving || now - p.lastMovedAt < STAND_STILL_MS) continue;
      eligible.push(p);
    }
    const halfAngle = (GARDEN_RULES.gazeHalfAngleDeg * Math.PI) / 180;
    const minDot = Math.cos(halfAngle);
    const seen = new Set<string>();
    for (let i = 0; i < eligible.length; i++) {
      for (let j = i + 1; j < eligible.length; j++) {
        const a = eligible[i];
        const b = eligible[j];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const dist = Math.hypot(dx, dz);
        if (dist > GARDEN_RULES.gazeRadius || dist < 0.65) continue;
        const nx = dx / dist;
        const nz = dz / dist;
        const dotA = Math.sin(a.yaw) * nx + Math.cos(a.yaw) * nz;
        const dotB = Math.sin(b.yaw) * -nx + Math.cos(b.yaw) * -nz;
        if (dotA < minDot || dotB < minDot) continue;
        const key = a.id < b.id ? `${a.id}|${b.id}` : `${b.id}|${a.id}`;
        const next = (this.gazeAcc.get(key) ?? 0) + dt;
        this.gazeAcc.set(key, next);
        seen.add(key);
        if (next >= GARDEN_RULES.gazeMs / 1000) {
          this.startBattle(a.id, b.id, now);
          return;
        }
      }
    }
    for (const key of [...this.gazeAcc.keys()]) {
      if (!seen.has(key)) this.gazeAcc.delete(key);
    }
  }

  private tick(): void {
    const now = Date.now();
    const dt = Math.min(0.12, Math.max(0, (now - this.lastTickAt) / 1000));
    this.lastTickAt = now;

    if (this.pendingToasts.length) {
      for (const text of this.pendingToasts.splice(0)) {
        this.broadcast("event", { kind: "toast", text, tone: "" } satisfies Garden3DEvent);
      }
    }

    for (const battle of [...this.battles.values()]) this.tickBattle(battle, dt, now);

    for (const p of this.players.values()) {
      if (p.state === "down" && now >= p.downUntil) {
        p.state = "explore";
        p.x = SPAWN_X + (Math.random() - 0.5) * 1.2;
        p.z = SPAWN_Z + (Math.random() - 0.5) * 1.0;
        p.yaw = Math.PI;
        p.moving = false;
        p.lastMovedAt = now;
        p.gazeLockUntil = now + 1500;
      }
    }

    this.updateGaze(now, dt);

    if (now - this.lastSnapshotAt < SNAPSHOT_INTERVAL_MS) return;
    this.lastSnapshotAt = now;
    for (const client of this.clients) {
      client.send("snapshot", this.snapshotFor(client.sessionId, now));
    }
  }

  private snapshotFor(selfId: string, now: number): Garden3DSnapshot {
    let sent = this.appearanceSent.get(selfId);
    if (!sent) {
      sent = new Set();
      this.appearanceSent.set(selfId, sent);
    }
    const players: NetPlayerSnapshot[] = [];
    for (const p of this.players.values()) {
      const firstTime = !sent.has(p.id);
      if (firstTime) sent.add(p.id);
      const battle = this.battleOf(p.id);
      let action: NetPlayerSnapshot["action"] = null;
      let stagger = 0;
      let counterReady = 0;
      let cooldowns = { q: 0, c: 0, g: 0, x: 0 };
      let hp: number = GARDEN_RULES.maxHp;
      let morale = 0;
      if (battle) {
        const f = this.fighterOf(battle, p.id);
        if (f) {
          hp = round(f.hp, 1);
          morale = round(f.morale, 1);
          stagger = round(f.stagger, 3);
          counterReady = round(f.counterReady, 3);
          cooldowns = {
            q: round(f.cooldowns.q, 3),
            c: round(f.cooldowns.c, 3),
            g: round(f.cooldowns.g, 3),
            x: round(f.cooldowns.x, 3)
          };
          action = f.action
            ? { type: f.action.type, t: round(f.action.t, 3), duration: round(f.action.duration, 3), windup: round(f.action.windup, 3) }
            : null;
        }
      }
      players.push({
        id: p.id,
        name: p.name,
        title: p.title,
        // 自己的外观每帧都带（数据很小，也方便重连后恢复）；其他玩家只在首次出现时下发。
        appearance: firstTime || p.id === selfId ? p.appearance : undefined,
        x: round(p.x, 3),
        z: round(p.z, 3),
        yaw: round(p.yaw, 3),
        moving: p.moving || now - p.lastMovedAt < MOVING_HOLD_MS,
        state: p.state,
        opponentId: p.opponentId,
        hp,
        morale,
        action,
        stagger,
        counterReady,
        cooldowns,
        downRemaining: p.state === "down" ? Math.max(0, round((p.downUntil - now) / 1000, 2)) : 0
      });
    }
    let battleSnap: NetBattleSnapshot | null = null;
    const own = this.battleOf(selfId);
    if (own) {
      battleSnap = {
        a: own.a,
        b: own.b,
        grapple: own.grapple
          ? {
              a: own.a,
              b: own.b,
              aClicks: own.grapple.aClicks,
              bClicks: own.grapple.bClicks,
              remaining: Math.max(0, round((GARDEN_RULES.grapple.durationMs / 1000 - own.grapple.t), 2))
            }
          : null,
        finishing: own.finishing
          ? { winnerId: own.finishing.winnerId, loserId: own.finishing.loserId, outcome: own.finishing.outcome }
          : null
      };
    }
    return {
      serverTime: now,
      selfId,
      roomCode: this.roomCode,
      players,
      battle: battleSnap,
      room: { players: players.length, max: this.maxClients }
    };
  }
}
