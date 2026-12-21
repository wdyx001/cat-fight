import * as C from "./constants";
import type {
  AttackType,
  ControlType,
  EncounterStage,
  EnhanceTier,
  SkillType
} from "./constants";
import type {
  AttackSnapshot,
  ControlSnapshot,
  GrappleSnapshot,
  PlayerSnapshot,
  ServerEvent,
  SkillSnapshot,
  SnapshotMessage
} from "./protocol";

/** 模拟内部的玩家数据；不直接暴露给客户端。 */
export interface SimPlayer {
  id: string;
  name: string;

  connected: boolean;
  disconnectedAt: number | null;

  state: C.PlayerState;
  x: number;
  y: number;
  vx: number;
  vy: number;
  dirX: number;
  dirY: number;

  inputX: number;
  inputY: number;
  lastMoveInputAt: number;

  spawnX: number;
  spawnY: number;

  hp: number;
  qi: number;
  dead: boolean;
  respawnAt: number | null;
  invulnUntil: number;

  encounterId: string | null;
  grappleId: string | null;

  control: {
    type: ControlType;
    until: number;
    sourceId: string;
    resumeState: C.ControlResumeState;
  } | null;

  enhancedTier: EnhanceTier;

  cooldowns: {
    light: number;
    heavy: number;
    haqi: number;
    laowu: number;
  };

  attack: {
    type: AttackType;
    seq: number;
    dirX: number;
    dirY: number;
    startEstimate: number;
    startedAt: number;
    windupEnd: number;
    backswingEnd: number;
    cooldownEnd: number;
    enhancedTier: EnhanceTier;
    resolved: boolean;
  } | null;

  skill: {
    type: SkillType;
    windupEnd: number;
    backswingEnd: number;
    resolved: boolean;
  } | null;

  comboCount: number;
  comboLastTapAt: number;
  comboExpiresAt: number;
  comboPaused: boolean;
  comboPausedRemaining: number;

  exitUntil: number | null;
  exitReason: string | null;
  detachEnd: number | null;

  readyQuarrel: boolean;
  readyBattle: boolean;
  encounterConfirm: boolean;

  regenEligibleAt: number;

  // 当前缠斗中，按客户端校时时间记录的上一次有效点击。
  grappleLastClientTime: number;
}

interface SimEncounter {
  id: string;
  a: string;
  b: string;
  stage: EncounterStage;
  stageEndsAt: number;
  initiatorId: string;
  grapple: SimGrapple | null;
  farSince: number | null;
}

interface SimGrapple {
  id: string;
  startAt: number;
  endAt: number;
  clickA: number;
  clickB: number;
  lastSeqA: number;
  lastSeqB: number;
  cap: number;
}

function dist(ax: number, ay: number, bx: number, by: number): number {
  return Math.hypot(ax - bx, ay - by);
}

function normalize(x: number, y: number): { x: number; y: number } {
  const len = Math.hypot(x, y);
  if (len < 1e-9) return { x: 0, y: 0 };
  return { x: x / len, y: y / len };
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function round3(value: number): number {
  return Math.round(value * 1000) / 1000;
}

/** 目标是否在（以攻击者朝向为中线的）扇形内。角度单位：度。 */
function inCone(
  ax: number,
  ay: number,
  dirX: number,
  dirY: number,
  tx: number,
  ty: number,
  range: number,
  halfAngleDeg: number
): boolean {
  const vx = tx - ax;
  const vy = ty - ay;
  const d = Math.hypot(vx, vy);
  if (d > range) return false;
  if (d < 1e-9) return true;
  const df = Math.hypot(dirX, dirY);
  if (df < 1e-9) return false;
  const dot = (vx * dirX + vy * dirY) / (d * df);
  return dot >= Math.cos((halfAngleDeg * Math.PI) / 180) - 1e-9;
}

function spawnPosition(index: number): { x: number; y: number } {
  const slot = index % 16;
  const point = slot % C.SPAWN_POINT_COUNT;
  const ringOffset = Math.floor(slot / C.SPAWN_POINT_COUNT) * 1.25;
  const angle = (point / C.SPAWN_POINT_COUNT) * Math.PI * 2 - Math.PI / 2;
  const radius = C.SPAWN_RING_RADIUS + ringOffset;
  return {
    x: C.MAP_CENTER + Math.cos(angle) * radius,
    y: C.MAP_CENTER + Math.sin(angle) * radius
  };
}

function tierMultiplier(tier: EnhanceTier): number {
  return C.ENHANCE_MULTIPLIER[tier];
}

function isEnhanceTier(value: unknown): value is 30 | 60 | 90 {
  return value === 30 || value === 60 || value === 90;
}

/**
 * 纯游戏规则模拟。不依赖 Colyseus、不依赖系统时钟；
 * 所有方法显式传入服务器时间 now，方便单元测试直接推进时间。
 */
export class GameSim {
  readonly maxPlayers = C.ROOM_MAX_CLIENTS;

  private readonly players = new Map<string, SimPlayer>();
  private readonly encounters = new Map<string, SimEncounter>();
  private readonly visibility = new Map<string, Set<string>>();
  private readonly pairImmunity = new Map<string, number>();
  private events: ServerEvent[] = [];

  private nextEncounterId = 1;
  private nextGrappleId = 1;
  private attackSeq = 1;
  private joinCounter = 0;

  private now = 0;
  private lastTickAt: number | null = null;

  // -------------------------------------------------------------------------
  // 玩家生命周期
  // -------------------------------------------------------------------------

  addPlayer(id: string, name: string, now: number): SimPlayer {
    const existing = this.players.get(id);
    if (existing) return existing;

    const index = this.joinCounter++ % 16;
    const spawn = spawnPosition(index);

    const player: SimPlayer = {
      id,
      name,
      connected: true,
      disconnectedAt: null,
      state: "explore",
      x: spawn.x,
      y: spawn.y,
      vx: 0,
      vy: 0,
      dirX: 0,
      dirY: 1,
      inputX: 0,
      inputY: 0,
      lastMoveInputAt: now - 1000,
      spawnX: spawn.x,
      spawnY: spawn.y,
      hp: C.HP_MAX,
      qi: 0,
      dead: false,
      respawnAt: null,
      invulnUntil: 0,
      encounterId: null,
      grappleId: null,
      control: null,
      enhancedTier: 0,
      cooldowns: { light: 0, heavy: 0, haqi: 0, laowu: 0 },
      attack: null,
      skill: null,
      comboCount: 0,
      comboLastTapAt: 0,
      comboExpiresAt: 0,
      comboPaused: false,
      comboPausedRemaining: 0,
      exitUntil: null,
      exitReason: null,
      detachEnd: null,
      readyQuarrel: false,
      readyBattle: false,
      encounterConfirm: false,
      regenEligibleAt: now,
      grappleLastClientTime: Number.NEGATIVE_INFINITY
    };

    this.players.set(id, player);
    this.visibility.set(id, new Set());
    this.now = Math.max(this.now, now);
    return player;
  }

  removePlayer(id: string, now: number): void {
    const player = this.players.get(id);
    if (!player) return;

    const enc = this.encounterFor(player);
    if (enc) {
      if (enc.stage === "grapple") {
        const other = enc.a === id ? enc.b : enc.a;
        if (this.players.has(other)) {
          this.resolveGrappleForfeit(enc, other, now, "removed");
        } else {
          this.endEncounter(enc, now, "removed");
        }
      } else {
        this.endEncounter(enc, now, "removed");
      }
    }

    this.players.delete(id);
    this.visibility.delete(id);
    for (const set of this.visibility.values()) set.delete(id);
    this.prunePairImmunity(now);
  }

  setConnected(id: string, connected: boolean, now: number): void {
    const player = this.players.get(id);
    if (!player) return;
    player.connected = connected;
    player.disconnectedAt = connected ? null : now;
    if (!connected) {
      player.inputX = 0;
      player.inputY = 0;
    }
  }

  setMoveInput(id: string, x: number, y: number, now: number): void {
    const player = this.players.get(id);
    if (!player || !Number.isFinite(x) || !Number.isFinite(y)) return;
    const n = normalize(x, y);
    player.inputX = n.x;
    player.inputY = n.y;
    player.lastMoveInputAt = now;
  }

  /** 测试/调试用：把玩家直接放到指定位置。网络层不会暴露此操作。 */
  placePlayer(id: string, x: number, y: number): void {
    const player = this.players.get(id);
    if (!player) return;
    player.x = clamp(x, 0, C.MAP_SIZE);
    player.y = clamp(y, 0, C.MAP_SIZE);
    player.vx = 0;
    player.vy = 0;
  }

  getPlayer(id: string): SimPlayer | undefined {
    return this.players.get(id);
  }

  getAllPlayers(): SimPlayer[] {
    return [...this.players.values()];
  }

  getPlayerCount(): number {
    return this.players.size;
  }

  getEncounterById(id: string): SimEncounter | undefined {
    return this.encounters.get(id);
  }

  getEncounterForPlayer(id: string): SimEncounter | undefined {
    const player = this.players.get(id);
    return player ? this.encounterFor(player) : undefined;
  }

  // -------------------------------------------------------------------------
  // 事件
  // -------------------------------------------------------------------------

  drainEvents(): ServerEvent[] {
    const out = this.events;
    this.events = [];
    return out;
  }

  private pushEvent(event: ServerEvent): void {
    this.events.push(event);
  }

  // -------------------------------------------------------------------------
  // 客户端意图：相遇与阶段确认
  // -------------------------------------------------------------------------

  interact(id: string, targetId: string, now: number): boolean {
    const actor = this.players.get(id);
    const target = this.players.get(targetId);
    if (!actor || !target) return false;
    this.refreshPlayer(actor, now);
    this.refreshPlayer(target, now);

    if (id === targetId) return false;
    if (actor.state !== "explore" || target.state !== "explore") return false;
    if (actor.dead || target.dead) return false;
    if (actor.control || target.control) return false;
    if (!actor.connected || !target.connected) return false;
    if (actor.encounterId || target.encounterId) return false;
    if (dist(actor.x, actor.y, target.x, target.y) > C.ENCOUNTER_RANGE) return false;
    if (this.isPairImmune(id, targetId, now)) return false;

    const enc: SimEncounter = {
      id: `e${this.nextEncounterId++}`,
      a: id,
      b: targetId,
      stage: "encounter",
      stageEndsAt: now + C.ENCOUNTER_PROMPT_MS,
      initiatorId: id,
      grapple: null,
      farSince: null
    };
    this.encounters.set(enc.id, enc);

    for (const p of [actor, target]) {
      p.encounterId = enc.id;
      p.state = "encounter";
      p.vx = 0;
      p.vy = 0;
      p.inputX = 0;
      p.inputY = 0;
      p.readyQuarrel = false;
      p.readyBattle = false;
      p.attack = null;
      p.skill = null;
      p.detachEnd = null;
      p.encounterConfirm = p.id === id;
      this.resetCombo(p);
    }
    this.faceToward(actor, target.x, target.y);
    this.faceToward(target, actor.x, actor.y);

    this.pushEvent({
      kind: "toast",
      to: [targetId],
      text: `${actor.name} 想和你碰一碰！（E 确认 / R 拒绝）`,
      x: actor.x,
      y: actor.y
    });
    return true;
  }

  encounterRes(id: string, encounterId: string, accept: boolean, now: number): boolean {
    const player = this.players.get(id);
    if (!player) return false;
    this.refreshPlayer(player, now);
    const enc = this.encounterFor(player);
    if (!enc || enc.id !== encounterId || enc.stage !== "encounter") return false;
    if (player.id === enc.initiatorId) return false; // 发起方已自动确认
    if (player.control || player.dead) return false;

    if (!accept) {
      this.endEncounter(enc, now, "declined");
      return true;
    }

    player.encounterConfirm = true;
    const a = this.players.get(enc.a);
    const b = this.players.get(enc.b);
    if (a?.encounterConfirm && b?.encounterConfirm) {
      this.transitionToPuff(enc, now);
    }
    return true;
  }

  scareConfirm(id: string, encounterId: string, now: number): boolean {
    const player = this.players.get(id);
    if (!player) return false;
    this.refreshPlayer(player, now);
    const enc = this.encounterFor(player);
    if (!enc || enc.id !== encounterId || enc.stage !== "puff") return false;
    if (player.control || player.dead) return false;
    if (player.readyQuarrel) return false;
    player.readyQuarrel = true;
    this.tryPuffToQuarrel(enc, now);
    return true;
  }

  battleConfirm(id: string, encounterId: string, now: number): boolean {
    const player = this.players.get(id);
    if (!player) return false;
    this.refreshPlayer(player, now);
    const enc = this.encounterFor(player);
    if (!enc || enc.id !== encounterId || enc.stage !== "quarrel") return false;
    if (player.control || player.dead) return false;
    if (player.readyBattle) return false;
    player.readyBattle = true;
    this.tryQuarrelToBattle(enc, now);
    return true;
  }

  leave(id: string, now: number): boolean {
    const player = this.players.get(id);
    if (!player) return false;
    this.refreshPlayer(player, now);
    const enc = this.encounterFor(player);
    if (!enc) return false;
    if (enc.stage === "battle" || enc.stage === "grapple") return false;
    if (player.control || player.dead) return false;
    this.endEncounter(enc, now, "leave");
    return true;
  }

  detach(id: string, now: number): boolean {
    const player = this.players.get(id);
    if (!player) return false;
    this.refreshPlayer(player, now);
    const enc = this.encounterFor(player);
    if (!enc || enc.stage !== "battle") return false;
    if (player.control || player.dead) return false;
    if (player.attack || player.skill || player.detachEnd !== null) return false;
    player.detachEnd = now + C.DETACH_MS;
    player.inputX = 0;
    player.inputY = 0;
    this.pushEvent({
      kind: "toast",
      to: [player.id],
      text: "脱战读条中…（受击会打断）",
      x: player.x,
      y: player.y
    });
    return true;
  }

  // -------------------------------------------------------------------------
  // 客户端意图：吵架技能 / 内个 / 蓄势
  // -------------------------------------------------------------------------

  neiTap(id: string, now: number): boolean {
    const player = this.players.get(id);
    if (!player) return false;
    this.refreshPlayer(player, now);
    const enc = this.encounterFor(player);
    if (!enc || enc.stage !== "quarrel") return false;
    if (player.control || player.dead || player.skill) return false;

    if (player.comboCount > 0) {
      if (now - player.comboLastTapAt < C.NEI_MIN_INTERVAL_MS) return false;
      if (player.comboPaused || now >= player.comboExpiresAt) {
        this.resetCombo(player);
      }
    }

    if (player.comboCount === 0) {
      player.comboCount = 1;
      player.comboLastTapAt = now;
      player.comboExpiresAt = now + C.NEI_GRACE_MS;
      this.addQi(player, C.NEI_QI_GAINS[0]);
      return true;
    }

    if (player.comboCount >= C.NEI_MAX_SEGMENTS) {
      this.resetCombo(player);
      return this.neiTap(id, now);
    }

    const next = player.comboCount + 1;
    this.addQi(player, C.NEI_QI_GAINS[next - 1]);
    player.comboLastTapAt = now;
    player.comboExpiresAt = now + C.NEI_GRACE_MS;
    if (next >= C.NEI_MAX_SEGMENTS) {
      // 第 8 段打满即正常完成，不再处于可被哈气打断的“进行中”。
      this.resetCombo(player);
    } else {
      player.comboCount = next;
    }
    return true;
  }

  haqi(id: string, now: number): boolean {
    return this.castSkill(id, "haqi", now);
  }

  laowu(id: string, now: number): boolean {
    return this.castSkill(id, "laowu", now);
  }

  enhance(id: string, tierInput: number, now: number): boolean {
    const player = this.players.get(id);
    if (!player) return false;
    this.refreshPlayer(player, now);
    if (!isEnhanceTier(tierInput)) return false;
    const enc = this.encounterFor(player);
    if (!enc || (enc.stage !== "quarrel" && enc.stage !== "battle")) return false;
    if (player.control || player.dead) return false;
    if (player.attack || player.skill || player.detachEnd !== null) return false;
    if (player.enhancedTier !== 0) return false;
    if (player.qi < tierInput) return false;

    player.qi -= tierInput;
    player.enhancedTier = tierInput;
    return true;
  }

  private castSkill(id: string, type: SkillType, now: number): boolean {
    const player = this.players.get(id);
    if (!player) return false;
    this.refreshPlayer(player, now);
    const enc = this.encounterFor(player);
    if (!enc || enc.stage !== "quarrel") return false;
    if (player.control || player.dead || player.skill) return false;

    const def = type === "haqi" ? C.HAQI : C.LAOWU;
    if (now < player.cooldowns[type]) return false;
    player.skill = {
      type,
      windupEnd: now + def.windupMs,
      backswingEnd: now + def.windupMs + def.backswingMs,
      resolved: false
    };
    player.cooldowns[type] = now + def.cooldownMs;
    this.faceTowardToOpponent(player, enc);
    return true;
  }

  // -------------------------------------------------------------------------
  // 客户端意图：战斗拍击与缠斗
  // -------------------------------------------------------------------------

  attack(
    id: string,
    type: AttackType,
    dirX: number,
    dirY: number,
    now: number,
    eventTime?: number
  ): boolean {
    const player = this.players.get(id);
    if (!player) return false;
    this.refreshPlayer(player, now);
    const enc = this.encounterFor(player);
    if (!enc || enc.stage !== "battle") return false;
    if (player.control || player.dead) return false;
    if (player.attack || player.skill || player.detachEnd !== null) return false;

    const def = type === "light" ? C.LIGHT_SLAP : C.HEAVY_SLAP;
    if (now < player.cooldowns[type]) return false;

    const dir = normalize(dirX, dirY);
    const useDir = Math.hypot(dir.x, dir.y) < 1e-9
      ? { x: player.dirX, y: player.dirY }
      : dir;
    if (Math.hypot(useDir.x, useDir.y) < 1e-9) {
      useDir.x = 0;
      useDir.y = 1;
    }

    const estimate = Number.isFinite(eventTime) ? (eventTime as number) : now;

    player.attack = {
      type,
      seq: this.attackSeq++,
      dirX: useDir.x,
      dirY: useDir.y,
      startEstimate: estimate,
      startedAt: now,
      windupEnd: now + def.windupMs,
      backswingEnd: now + def.windupMs + def.backswingMs,
      cooldownEnd: now + def.cooldownMs,
      enhancedTier: player.enhancedTier,
      resolved: false
    };
    player.cooldowns[type] = now + def.cooldownMs;
    player.dirX = useDir.x;
    player.dirY = useDir.y;
    player.inputX = 0;
    player.inputY = 0;

    // 第二拍出手时，先做“同时拍击”判定，再做任何伤害结算。
    const other = this.opponentOf(player, enc);
    if (other && this.shouldEnterGrapple(player, other, enc, now)) {
      this.enterGrapple(enc, now);
    }
    return true;
  }

  grappleClick(
    id: string,
    grappleId: string,
    seq: number,
    clientTime: number,
    now: number
  ): boolean {
    const player = this.players.get(id);
    if (!player) return false;
    this.refreshPlayer(player, now);
    if (player.control || player.dead) return false;
    const enc = this.encounterFor(player);
    if (!enc || enc.stage !== "grapple") return false;
    const g = enc.grapple;
    if (!g || g.id !== grappleId) return false;
    if (id !== enc.a && id !== enc.b) return false;
    if (!Number.isFinite(seq) || !Number.isFinite(clientTime)) return false;
    if (now > g.endAt) return false;

    const side = id === enc.a ? "A" : "B";
    const lastSeq = side === "A" ? g.lastSeqA : g.lastSeqB;
    const count = side === "A" ? g.clickA : g.clickB;
    if (seq <= lastSeq) return false;
    if (count >= g.cap) return false;
    if (clientTime < g.startAt - 200 || clientTime > g.endAt + 200) return false;
    if (clientTime <= player.grappleLastClientTime) return false;
    if (clientTime - player.grappleLastClientTime < C.GRAPPLE_CLICK_MIN_INTERVAL_MS) return false;

    player.grappleLastClientTime = clientTime;
    if (side === "A") {
      g.lastSeqA = seq;
      g.clickA += 1;
    } else {
      g.lastSeqB = seq;
      g.clickB += 1;
    }
    return true;
  }

  // -------------------------------------------------------------------------
  // 其他意图
  // -------------------------------------------------------------------------

  emote(id: string, rawText: string, now: number): boolean {
    const player = this.players.get(id);
    if (!player) return false;
    this.refreshPlayer(player, now);
    if (player.dead) return false;
    if (player.control) return false;
    if (player.state === "grapple" || player.state === "exit") return false;
    const text = String(rawText ?? "").slice(0, C.EMOTE_MAX_LENGTH);
    if (!text) return false;
    this.pushEvent({
      kind: "emote",
      from: id,
      text,
      x: player.x,
      y: player.y
    });
    return true;
  }

  // -------------------------------------------------------------------------
  // tick
  // -------------------------------------------------------------------------

  tick(now: number): void {
    const dtMs = this.lastTickAt === null ? 0 : Math.max(0, now - this.lastTickAt);
    this.lastTickAt = now;
    this.now = now;

    for (const player of this.players.values()) {
      this.refreshPlayer(player, now);
      if (now - player.lastMoveInputAt > 300) {
        player.inputX = 0;
        player.inputY = 0;
      }
    }

    for (const enc of [...this.encounters.values()]) {
      if (!this.encounters.has(enc.id)) continue;
      const a = this.players.get(enc.a);
      const b = this.players.get(enc.b);
      if (!a || !b) {
        this.endEncounter(enc, now, "missing");
        continue;
      }

      if (enc.stage !== "grapple") {
        const aDisc = a.disconnectedAt !== null ? now - a.disconnectedAt : -1;
        const bDisc = b.disconnectedAt !== null ? now - b.disconnectedAt : -1;
        if (aDisc >= C.DISCONNECT_ENCOUNTER_GRACE_MS || bDisc >= C.DISCONNECT_ENCOUNTER_GRACE_MS) {
          this.endEncounter(enc, now, "disconnect");
          continue;
        }
      }

      switch (enc.stage) {
        case "encounter": {
          this.positionPlayersForStage(a, b);
          if (now >= enc.stageEndsAt) this.endEncounter(enc, now, "timeout");
          break;
        }
        case "puff": {
          this.addQi(a, (C.PUFF_QI_PER_SECOND * dtMs) / 1000);
          this.addQi(b, (C.PUFF_QI_PER_SECOND * dtMs) / 1000);
          this.tickPuffLeash(enc, a, b, now);
          if (!this.encounters.has(enc.id)) break;
          if (now >= enc.stageEndsAt) {
            if (dist(a.x, a.y, b.x, b.y) <= C.QUARREL_RANGE) {
              this.transitionToQuarrel(enc, now);
            } else {
              this.endEncounter(enc, now, "timeout");
            }
            break;
          }
          this.tryPuffToQuarrel(enc, now);
          break;
        }
        case "quarrel": {
          this.resolveSkillIfDue(a, enc, now);
          if (!this.encounters.has(enc.id)) break;
          this.resolveSkillIfDue(b, enc, now);
          if (!this.encounters.has(enc.id)) break;
          this.cleanupSkills(a, now);
          this.cleanupSkills(b, now);
          if (now >= enc.stageEndsAt) {
            this.endEncounter(enc, now, "timeout");
            break;
          }
          this.tryQuarrelToBattle(enc, now);
          break;
        }
        case "battle": {
          this.resolveAttackIfDue(a, enc, now);
          if (!this.encounters.has(enc.id)) break;
          this.resolveAttackIfDue(b, enc, now);
          if (!this.encounters.has(enc.id)) break;
          this.cleanupAttacks(a, now);
          this.cleanupAttacks(b, now);

          if (a.detachEnd !== null && now >= a.detachEnd) {
            this.endEncounter(enc, now, "detach");
            break;
          }
          if (b.detachEnd !== null && now >= b.detachEnd) {
            this.endEncounter(enc, now, "detach");
            break;
          }
          if (now >= enc.stageEndsAt) {
            this.endEncounter(enc, now, "timeout");
            break;
          }
          break;
        }
        case "grapple": {
          this.tickGrapple(enc, now);
          break;
        }
      }
    }

    this.movePlayers(now, dtMs);
    this.regenPlayers(now, dtMs);
    this.prunePairImmunity(now);
  }

  // -------------------------------------------------------------------------
  // 内部：阶段推进
  // -------------------------------------------------------------------------

  private transitionToPuff(enc: SimEncounter, now: number): void {
    const a = this.players.get(enc.a);
    const b = this.players.get(enc.b);
    if (!a || !b) {
      this.endEncounter(enc, now, "missing");
      return;
    }
    enc.stage = "puff";
    enc.stageEndsAt = now + C.PUFF_DURATION_MS;
    enc.farSince = null;
    for (const p of [a, b]) {
      p.state = "puff";
      p.readyQuarrel = false;
      p.readyBattle = false;
      p.encounterConfirm = false;
      p.attack = null;
      p.skill = null;
      p.detachEnd = null;
      this.resetCombo(p);
    }
    this.faceToward(a, b.x, b.y);
    this.faceToward(b, a.x, a.y);
  }

  private transitionToQuarrel(enc: SimEncounter, now: number): void {
    const a = this.players.get(enc.a);
    const b = this.players.get(enc.b);
    if (!a || !b) {
      this.endEncounter(enc, now, "missing");
      return;
    }
    enc.stage = "quarrel";
    enc.stageEndsAt = now + C.QUARREL_DURATION_MS;
    for (const p of [a, b]) {
      p.state = "quarrel";
      p.readyQuarrel = false;
      p.readyBattle = false;
      p.encounterConfirm = false;
      p.attack = null;
      p.skill = null;
      p.detachEnd = null;
      this.resetCombo(p);
    }
    this.faceToward(a, b.x, b.y);
    this.faceToward(b, a.x, a.y);
  }

  private transitionToBattle(enc: SimEncounter, now: number): void {
    const a = this.players.get(enc.a);
    const b = this.players.get(enc.b);
    if (!a || !b) {
      this.endEncounter(enc, now, "missing");
      return;
    }
    enc.stage = "battle";
    enc.stageEndsAt = now + C.BATTLE_DURATION_MS;
    for (const p of [a, b]) {
      p.state = "battle";
      p.readyQuarrel = false;
      p.readyBattle = false;
      p.encounterConfirm = false;
      p.attack = null;
      p.skill = null;
      p.detachEnd = null;
      p.cooldowns.light = 0;
      p.cooldowns.heavy = 0;
      p.exitUntil = null;
      p.exitReason = null;
      this.resetCombo(p);
    }
    this.faceToward(a, b.x, b.y);
    this.faceToward(b, a.x, a.y);
  }

  private tryPuffToQuarrel(enc: SimEncounter, now: number): void {
    if (enc.stage !== "puff") return;
    const a = this.players.get(enc.a);
    const b = this.players.get(enc.b);
    if (!a || !b) return;
    if (!a.readyQuarrel || !b.readyQuarrel) return;
    if (dist(a.x, a.y, b.x, b.y) > C.QUARREL_RANGE) return;
    this.transitionToQuarrel(enc, now);
  }

  private tryQuarrelToBattle(enc: SimEncounter, now: number): void {
    if (enc.stage !== "quarrel") return;
    const a = this.players.get(enc.a);
    const b = this.players.get(enc.b);
    if (!a || !b) return;
    if (!a.readyBattle || !b.readyBattle) return;
    if (a.control || b.control) return;
    this.transitionToBattle(enc, now);
  }

  private tickPuffLeash(enc: SimEncounter, a: SimPlayer, b: SimPlayer, now: number): void {
    if (dist(a.x, a.y, b.x, b.y) > C.PUFF_LEASH_RANGE) {
      if (enc.farSince === null) enc.farSince = now;
      if (now - enc.farSince >= C.PUFF_LEASH_GRACE_MS) {
        this.endEncounter(enc, now, "leash");
      }
    } else {
      enc.farSince = null;
    }
  }

  private positionPlayersForStage(a: SimPlayer, b: SimPlayer): void {
    a.vx = 0;
    a.vy = 0;
    b.vx = 0;
    b.vy = 0;
  }

  private endEncounter(enc: SimEncounter, now: number, reason: string): void {
    const a = this.players.get(enc.a);
    const b = this.players.get(enc.b);
    this.pairImmunity.set(this.pairKey(enc.a, enc.b), now + C.ENCOUNTER_COOLDOWN_MS);

    for (const p of [a, b]) {
      if (!p) continue;
      p.encounterId = null;
      p.grappleId = null;
      p.readyQuarrel = false;
      p.readyBattle = false;
      p.encounterConfirm = false;
      p.attack = null;
      p.skill = null;
      p.detachEnd = null;
      p.control = null;
      p.enhancedTier = 0;
      p.comboCount = 0;
      p.comboLastTapAt = 0;
      p.comboExpiresAt = 0;
      p.comboPaused = false;
      p.comboPausedRemaining = 0;
      p.state = "exit";
      p.exitUntil = now + C.EXIT_TRANSITION_MS;
      p.exitReason = reason;
      p.regenEligibleAt = now + C.REGEN_DELAY_MS;
      p.vx = 0;
      p.vy = 0;
      p.inputX = 0;
      p.inputY = 0;
      p.grappleLastClientTime = Number.NEGATIVE_INFINITY;
    }
    this.encounters.delete(enc.id);
  }

  // -------------------------------------------------------------------------
  // 内部：控制 / 连段 / 资源
  // -------------------------------------------------------------------------

  private refreshPlayer(player: SimPlayer, now: number): void {
    if (player.control && now >= player.control.until) {
      const old = player.control;
      player.control = null;
      if (old.type === "daze" && player.comboPaused) {
        player.comboExpiresAt = now + player.comboPausedRemaining;
        player.comboPaused = false;
      }
    }
    if (player.comboCount > 0 && !player.comboPaused && now >= player.comboExpiresAt) {
      this.resetCombo(player);
    }
    if (player.state === "exit" && player.exitUntil !== null && now >= player.exitUntil) {
      player.state = "explore";
      player.exitUntil = null;
    }
    if (player.dead && player.respawnAt !== null && now >= player.respawnAt) {
      this.respawn(player, now);
    }
  }

  private respawn(player: SimPlayer, now: number): void {
    player.dead = false;
    player.hp = C.HP_MAX;
    player.qi = 0;
    player.respawnAt = null;
    player.invulnUntil = now + C.RESPAWN_INVULN_MS;
    player.x = player.spawnX;
    player.y = player.spawnY;
    player.vx = 0;
    player.vy = 0;
    player.inputX = 0;
    player.inputY = 0;
    player.control = null;
    player.enhancedTier = 0;
    player.comboCount = 0;
    player.comboLastTapAt = 0;
    player.comboExpiresAt = 0;
    player.comboPaused = false;
    player.comboPausedRemaining = 0;
    player.attack = null;
    player.skill = null;
    player.detachEnd = null;
    player.readyQuarrel = false;
    player.readyBattle = false;
    player.encounterConfirm = false;
    player.exitUntil = null;
    player.exitReason = null;
    player.regenEligibleAt = now;
    player.state = "explore";
    this.pushEvent({
      kind: "respawn",
      targetId: player.id,
      x: player.x,
      y: player.y
    });
  }

  private applyControl(
    player: SimPlayer,
    type: ControlType,
    durationMs: number,
    sourceId: string,
    resumeState: C.ControlResumeState,
    now: number
  ): boolean {
    const end = now + durationMs;
    const old = player.control;
    if (old && old.until >= end) return false;

    if (old && old.type === "daze" && player.comboPaused) {
      if (type !== "daze" && player.comboCount > 0) {
        player.comboExpiresAt = now + player.comboPausedRemaining;
      }
      if (type !== "daze") player.comboPaused = false;
    }

    player.control = { type, until: end, sourceId, resumeState };

    if (type === "daze" && player.comboCount > 0 && !player.comboPaused) {
      player.comboPausedRemaining = Math.max(0, player.comboExpiresAt - now);
      player.comboPaused = true;
    }

    // 控制会打断当前前摇/后摇/脱战读条；冷却不返还，强化保留。
    player.attack = null;
    player.skill = null;
    player.detachEnd = null;
    player.inputX = 0;
    player.inputY = 0;
    player.vx = 0;
    player.vy = 0;
    return true;
  }

  private resetCombo(player: SimPlayer): void {
    player.comboCount = 0;
    player.comboLastTapAt = 0;
    player.comboExpiresAt = 0;
    player.comboPaused = false;
    player.comboPausedRemaining = 0;
  }

  private addQi(player: SimPlayer, amount: number): void {
    if (!Number.isFinite(amount)) return;
    player.qi = clamp(player.qi + amount, 0, C.QI_MAX);
  }

  private isInvulnerable(player: SimPlayer, now: number): boolean {
    return now < player.invulnUntil;
  }

  // -------------------------------------------------------------------------
  // 内部：技能结算
  // -------------------------------------------------------------------------

  private resolveSkillIfDue(player: SimPlayer, enc: SimEncounter, now: number): void {
    const skill = player.skill;
    if (!skill || skill.resolved || now < skill.windupEnd) return;
    skill.resolved = true;

    const other = this.opponentOf(player, enc);
    if (!other) return;
    if (player.dead || other.dead || this.isInvulnerable(other, now)) return;

    const isHaqi = skill.type === "haqi";
    const def = isHaqi ? C.HAQI : C.LAOWU;
    if (!inCone(player.x, player.y, player.dirX, player.dirY, other.x, other.y, def.range, def.halfAngleDeg)) {
      return;
    }

    if (isHaqi) {
      this.refreshPlayer(other, now);
      const activeCombo =
        other.comboCount > 0 &&
        other.comboCount < C.NEI_MAX_SEGMENTS &&
        (other.comboPaused || now < other.comboExpiresAt);
      if (!activeCombo) return;
      const target = other;
      this.resetCombo(target);
      this.applyControl(target, "choke", C.HAQI.chokeMs, player.id, "quarrel", now);
      this.addQi(player, C.HAQI.qiGain);
      this.pushEvent({
        kind: "interrupt",
        from: player.id,
        targetId: target.id,
        x: target.x,
        y: target.y
      });
    } else {
      this.applyControl(other, "daze", C.LAOWU.dazeMs, player.id, "quarrel", now);
      this.addQi(player, C.LAOWU.qiGain);
      this.pushEvent({
        kind: "laowu_hit",
        from: player.id,
        targetId: other.id,
        x: other.x,
        y: other.y
      });
    }
  }

  private cleanupSkills(player: SimPlayer, now: number): void {
    if (player.skill && player.skill.resolved && now >= player.skill.backswingEnd) {
      player.skill = null;
    }
  }

  // -------------------------------------------------------------------------
  // 内部：拍击结算
  // -------------------------------------------------------------------------

  private shouldEnterGrapple(
    attacker: SimPlayer,
    other: SimPlayer,
    enc: SimEncounter,
    now: number
  ): boolean {
    if (enc.stage !== "battle") return false;
    if (!attacker.attack || attacker.attack.resolved) return false;
    if (!other.attack || other.attack.resolved) return false;
    if (attacker.control || other.control) return false;
    if (attacker.dead || other.dead) return false;
    if (this.isInvulnerable(attacker, now) || this.isInvulnerable(other, now)) return false;

    const current = attacker.attack;
    const prior = other.attack;

    // 第二拍出手时，第一拍必须仍在本次前摇内（尚未到命中时刻）。
    if (now > prior.windupEnd) return false;
    // 服务器接收时间也作为 sanity bound，防止伪造 clientTime 跨越太久。
    if (Math.abs(now - prior.startedAt) > C.GRAPPLE_WINDOW_MS + 100) return false;
    if (Math.abs(current.startEstimate - prior.startEstimate) > C.GRAPPLE_WINDOW_MS) return false;

    const currentRange = current.type === "light" ? C.LIGHT_SLAP.range : C.HEAVY_SLAP.range;
    const priorRange = prior.type === "light" ? C.LIGHT_SLAP.range : C.HEAVY_SLAP.range;

    if (!inCone(attacker.x, attacker.y, current.dirX, current.dirY, other.x, other.y, currentRange, C.ATTACK_CONE_HALF_ANGLE_DEG)) {
      return false;
    }
    if (!inCone(other.x, other.y, prior.dirX, prior.dirY, attacker.x, attacker.y, priorRange, C.ATTACK_CONE_HALF_ANGLE_DEG)) {
      return false;
    }
    return true;
  }

  private resolveAttackIfDue(player: SimPlayer, enc: SimEncounter, now: number): void {
    const attack = player.attack;
    if (!attack || attack.resolved || now < attack.windupEnd) return;
    attack.resolved = true;

    const other = this.opponentOf(player, enc);
    if (!other) {
      player.enhancedTier = 0;
      return;
    }

    const def = attack.type === "light" ? C.LIGHT_SLAP : C.HEAVY_SLAP;
    const hit =
      !other.dead &&
      !this.isInvulnerable(other, now) &&
      inCone(player.x, player.y, attack.dirX, attack.dirY, other.x, other.y, def.range, C.ATTACK_CONE_HALF_ANGLE_DEG);

    if (!hit) {
      // 挥空也清除强化。
      player.enhancedTier = 0;
      return;
    }

    const damage = Math.floor(def.damage * tierMultiplier(attack.enhancedTier));
    const result = this.dealDamage(other, damage, player.id, now);
    this.pushEvent({
      kind: "hit",
      from: player.id,
      targetId: other.id,
      damage: result.dealt,
      heavy: attack.type === "heavy",
      x: other.x,
      y: other.y
    });
    player.enhancedTier = 0;

    if (result.killed) {
      this.endEncounter(enc, now, "ko");
      return;
    }
    this.applyControl(other, "hitstun", C.HITSTUN_MS, player.id, "battle", now);
  }

  private cleanupAttacks(player: SimPlayer, now: number): void {
    if (player.attack && player.attack.resolved && now >= player.attack.backswingEnd) {
      player.attack = null;
    }
  }

  private dealDamage(
    target: SimPlayer,
    amount: number,
    sourceId: string,
    now: number
  ): { dealt: number; killed: boolean } {
    if (target.dead || this.isInvulnerable(target, now)) return { dealt: 0, killed: false };
    const before = target.hp;
    target.hp = Math.max(0, target.hp - amount);
    const dealt = before - target.hp;
    if (target.hp <= 0) {
      target.hp = 0;
      target.dead = true;
      target.qi = 0;
      target.enhancedTier = 0;
      target.respawnAt = now + C.EXIT_TRANSITION_MS + C.RESPAWN_DELAY_MS;
      target.attack = null;
      target.skill = null;
      target.detachEnd = null;
      target.control = null;
      target.vx = 0;
      target.vy = 0;
      target.inputX = 0;
      target.inputY = 0;
      this.pushEvent({
        kind: "ko",
        from: sourceId,
        targetId: target.id,
        x: target.x,
        y: target.y
      });
      return { dealt, killed: true };
    }
    return { dealt, killed: false };
  }

  // -------------------------------------------------------------------------
  // 内部：缠斗
  // -------------------------------------------------------------------------

  private enterGrapple(enc: SimEncounter, now: number): void {
    const a = this.players.get(enc.a);
    const b = this.players.get(enc.b);
    if (!a || !b) return;

    const g: SimGrapple = {
      id: `g${this.nextGrappleId++}`,
      startAt: now,
      endAt: now + C.GRAPPLE_DURATION_MS,
      clickA: 0,
      clickB: 0,
      lastSeqA: 0,
      lastSeqB: 0,
      cap: C.GRAPPLE_CLICK_CAP
    };

    enc.stage = "grapple";
    enc.stageEndsAt = g.endAt;
    enc.grapple = g;
    enc.farSince = null;

    for (const p of [a, b]) {
      p.state = "grapple";
      p.attack = null;
      p.skill = null;
      p.detachEnd = null;
      p.control = null;
      p.grappleLastClientTime = Number.NEGATIVE_INFINITY;
      this.resetCombo(p);
      p.vx = 0;
      p.vy = 0;
      p.inputX = 0;
      p.inputY = 0;
    }
    a.grappleId = g.id;
    b.grappleId = g.id;

    const d = normalize(b.x - a.x, b.y - a.y);
    const dx = Math.hypot(d.x, d.y) < 1e-9 ? 1 : d.x;
    const dy = Math.hypot(d.x, d.y) < 1e-9 ? 0 : d.y;
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    a.x = clamp(mx - dx * (C.GRAPPLE_SEPARATION / 2), 0, C.MAP_SIZE);
    a.y = clamp(my - dy * (C.GRAPPLE_SEPARATION / 2), 0, C.MAP_SIZE);
    b.x = clamp(mx + dx * (C.GRAPPLE_SEPARATION / 2), 0, C.MAP_SIZE);
    b.y = clamp(my + dy * (C.GRAPPLE_SEPARATION / 2), 0, C.MAP_SIZE);
    a.dirX = dx;
    a.dirY = dy;
    b.dirX = -dx;
    b.dirY = -dy;

    this.pushEvent({
      kind: "grapple_start",
      from: a.id,
      targetId: b.id,
      x: mx,
      y: my
    });
  }

  private tickGrapple(enc: SimEncounter, now: number): void {
    const a = this.players.get(enc.a);
    const b = this.players.get(enc.b);
    const g = enc.grapple;
    if (!a || !b || !g) {
      this.endEncounter(enc, now, "missing");
      return;
    }

    const aDisc = a.disconnectedAt !== null ? now - a.disconnectedAt : -1;
    const bDisc = b.disconnectedAt !== null ? now - b.disconnectedAt : -1;
    if (aDisc >= C.DISCONNECT_GRAPPLE_GRACE_MS || bDisc >= C.DISCONNECT_GRAPPLE_GRACE_MS) {
      if (a.disconnectedAt !== null && b.disconnectedAt !== null) {
        this.resolveGrappleForfeit(enc, null, now, "disconnect");
      } else if (aDisc >= C.DISCONNECT_GRAPPLE_GRACE_MS) {
        this.resolveGrappleForfeit(enc, b.id, now, "disconnect");
      } else {
        this.resolveGrappleForfeit(enc, a.id, now, "disconnect");
      }
      return;
    }

    if (now >= g.endAt || g.clickA >= g.cap || g.clickB >= g.cap) {
      this.resolveGrapple(enc, now);
    }
  }

  private resolveGrapple(enc: SimEncounter, now: number): void {
    const a = this.players.get(enc.a);
    const b = this.players.get(enc.b);
    const g = enc.grapple;
    if (!a || !b || !g) {
      this.endEncounter(enc, now, "missing");
      return;
    }

    const tie = g.clickA === g.clickB;
    const winner = tie ? null : g.clickA > g.clickB ? a : b;
    const loser = tie ? null : winner === a ? b : a;

    let damage = 0;
    if (winner && loser) {
      const diff = Math.abs(g.clickA - g.clickB);
      const base = Math.floor(Math.min(C.GRAPPLE_BASE_DAMAGE_CAP, C.GRAPPLE_BASE_DAMAGE + diff * C.GRAPPLE_DIFF_MULTIPLIER));
      damage = Math.floor(Math.min(C.GRAPPLE_FINAL_DAMAGE_CAP, base * tierMultiplier(winner.enhancedTier)));
    }

    this.pushApartAfterGrapple(a, b, enc);
    const midX = (a.x + b.x) / 2;
    const midY = (a.y + b.y) / 2;

    let killed = false;
    if (winner && loser && damage > 0) {
      const result = this.dealDamage(loser, damage, winner.id, now);
      killed = result.killed;
      damage = result.dealt;
    }

    const winnerId = winner?.id ?? null;
    const loserId = loser?.id ?? null;
    this.endEncounter(enc, now, "grapple");

    if (winner && loser && !killed && damage > 0 && !this.isInvulnerable(loser, now)) {
      // 缠斗败者硬直：遭遇已结束，控制覆盖层到点后回探索。
      this.applyControl(loser, "grapple_stun", C.GRAPPLE_LOSER_STUN_MS, winner.id, "explore", now);
    }

    this.pushEvent({
      kind: "grapple_end",
      tie,
      winnerId: winnerId ?? undefined,
      loserId: loserId ?? undefined,
      damage,
      reason: "resolved",
      x: midX,
      y: midY
    });
  }

  private resolveGrappleForfeit(
    enc: SimEncounter,
    winnerId: string | null,
    now: number,
    reason: string
  ): void {
    const a = this.players.get(enc.a);
    const b = this.players.get(enc.b);
    if (!a || !b) {
      this.endEncounter(enc, now, "missing");
      return;
    }
    const tie = winnerId === null;
    const winner = tie ? null : winnerId === a.id ? a : b;
    const loser = tie ? null : winner === a ? b : a;
    this.pushApartAfterGrapple(a, b, enc);
    const midX = (a.x + b.x) / 2;
    const midY = (a.y + b.y) / 2;
    this.endEncounter(enc, now, reason);
    this.pushEvent({
      kind: "grapple_end",
      tie,
      winnerId: winner?.id,
      loserId: loser?.id,
      damage: 0,
      reason,
      x: midX,
      y: midY
    });
  }

  private pushApartAfterGrapple(a: SimPlayer, b: SimPlayer, _enc: SimEncounter): void {
    const d = normalize(b.x - a.x, b.y - a.y);
    const dx = Math.hypot(d.x, d.y) < 1e-9 ? 1 : d.x;
    const dy = Math.hypot(d.x, d.y) < 1e-9 ? 0 : d.y;
    a.x = clamp(a.x - dx * C.GRAPPLE_PUSH_APART, 0, C.MAP_SIZE);
    a.y = clamp(a.y - dy * C.GRAPPLE_PUSH_APART, 0, C.MAP_SIZE);
    b.x = clamp(b.x + dx * C.GRAPPLE_PUSH_APART, 0, C.MAP_SIZE);
    b.y = clamp(b.y + dy * C.GRAPPLE_PUSH_APART, 0, C.MAP_SIZE);
    a.vx = 0;
    a.vy = 0;
    b.vx = 0;
    b.vy = 0;
  }

  // -------------------------------------------------------------------------
  // 内部：移动 / 回血
  // -------------------------------------------------------------------------

  private movePlayers(now: number, dtMs: number): void {
    const dt = dtMs / 1000;
    for (const player of this.players.values()) {
      const oldX = player.x;
      const oldY = player.y;

      if (!this.canMove(player)) {
        player.vx = 0;
        player.vy = 0;
        continue;
      }

      let speed = C.BASE_SPEED;
      if (player.state === "puff") speed = C.PUFF_SPEED;
      if (player.state === "battle") {
        // 战斗中的移动速度与探索相同，只是动作/读条期间被锁。
        speed = C.BASE_SPEED;
      }

      const len = Math.hypot(player.inputX, player.inputY);
      if (len > 1e-9 && dt > 0) {
        player.x = clamp(player.x + player.inputX * speed * dt, 0, C.MAP_SIZE);
        player.y = clamp(player.y + player.inputY * speed * dt, 0, C.MAP_SIZE);
        player.dirX = player.inputX / len;
        player.dirY = player.inputY / len;
      }
      if (dt > 0) {
        player.vx = (player.x - oldX) / dt;
        player.vy = (player.y - oldY) / dt;
      } else {
        player.vx = 0;
        player.vy = 0;
      }
      this.now = now;
    }
  }

  private canMove(player: SimPlayer): boolean {
    if (player.dead || player.control) return false;
    if (player.attack || player.skill || player.detachEnd !== null) return false;
    return player.state === "explore" || player.state === "puff" || player.state === "battle";
  }

  private regenPlayers(now: number, dtMs: number): void {
    const dt = dtMs / 1000;
    for (const player of this.players.values()) {
      if (player.dead || player.control) continue;
      if (player.state !== "explore") continue;
      if (player.hp >= C.HP_MAX) continue;
      if (now < player.regenEligibleAt) continue;
      player.hp = Math.min(C.HP_MAX, player.hp + C.REGEN_HP_PER_SECOND * dt);
    }
  }

  // -------------------------------------------------------------------------
  // 内部：辅助
  // -------------------------------------------------------------------------

  private encounterFor(player: SimPlayer): SimEncounter | undefined {
    return player.encounterId ? this.encounters.get(player.encounterId) : undefined;
  }

  private opponentOf(player: SimPlayer, enc: SimEncounter): SimPlayer | undefined {
    const otherId = enc.a === player.id ? enc.b : enc.a;
    return this.players.get(otherId);
  }

  private faceToward(player: SimPlayer, tx: number, ty: number): void {
    const d = normalize(tx - player.x, ty - player.y);
    if (Math.hypot(d.x, d.y) > 1e-9) {
      player.dirX = d.x;
      player.dirY = d.y;
    }
  }

  private faceTowardToOpponent(player: SimPlayer, enc: SimEncounter): void {
    const other = this.opponentOf(player, enc);
    if (other) this.faceToward(player, other.x, other.y);
  }

  private pairKey(a: string, b: string): string {
    return a < b ? `${a}|${b}` : `${b}|${a}`;
  }

  private isPairImmune(a: string, b: string, now: number): boolean {
    const until = this.pairImmunity.get(this.pairKey(a, b));
    return until !== undefined && now < until;
  }

  private prunePairImmunity(now: number): void {
    for (const [key, until] of this.pairImmunity) {
      if (until <= now) this.pairImmunity.delete(key);
    }
  }

  // -------------------------------------------------------------------------
  // 快照与 AOI
  // -------------------------------------------------------------------------

  private updateVisibility(viewer: SimPlayer, now: number): Set<string> {
    const previous = this.visibility.get(viewer.id) ?? new Set<string>();
    const next = new Set<string>();
    next.add(viewer.id);

    const participants = new Set<string>([viewer.id]);
    const enc = this.encounterFor(viewer);
    if (enc) {
      participants.add(enc.a);
      participants.add(enc.b);
    }

    for (const other of this.players.values()) {
      if (other.id === viewer.id) continue;
      const d = dist(viewer.x, viewer.y, other.x, other.y);
      const wasVisible = previous.has(other.id);
      const forceVisible = participants.has(other.id);
      const visible = forceVisible || (wasVisible ? d <= C.AOI_LEAVE_RADIUS : d <= C.AOI_ENTER_RADIUS);
      if (visible) next.add(other.id);
    }

    // 清理已经离开房间的玩家。
    for (const id of previous) {
      if (!this.players.has(id)) next.delete(id);
    }

    this.visibility.set(viewer.id, next);
    void now;
    return next;
  }

  snapshotFor(viewerId: string, now: number): SnapshotMessage {
    const viewer = this.players.get(viewerId);
    if (!viewer) {
      return {
        serverTime: now,
        selfId: viewerId,
        players: [],
        encounter: null,
        room: { players: this.players.size, max: this.maxPlayers }
      };
    }

    const visible = this.updateVisibility(viewer, now);
    const players: PlayerSnapshot[] = [];
    for (const p of this.players.values()) {
      if (!visible.has(p.id)) continue;
      players.push(this.playerSnapshot(p, now));
    }

    const enc = this.encounterFor(viewer);
    let encounterSnap = null;
    if (enc) {
      const a = this.players.get(enc.a);
      const b = this.players.get(enc.b);
      const g = enc.grapple;
      encounterSnap = {
        id: enc.id,
        a: enc.a,
        b: enc.b,
        stage: enc.stage,
        stageEndsAt: enc.stageEndsAt,
        initiatorId: enc.initiatorId,
        confirmA: a?.encounterConfirm ?? false,
        confirmB: b?.encounterConfirm ?? false,
        readyA: a?.readyQuarrel ?? false,
        readyB: b?.readyQuarrel ?? false,
        grapple: g
          ? ({
              id: g.id,
              a: enc.a,
              b: enc.b,
              startAt: g.startAt,
              endAt: g.endAt,
              clickA: g.clickA,
              clickB: g.clickB,
              cap: g.cap
            } satisfies GrappleSnapshot)
          : null
      };
    }

    return {
      serverTime: now,
      selfId: viewerId,
      players,
      encounter: encounterSnap,
      room: { players: this.players.size, max: this.maxPlayers }
    };
  }

  private playerSnapshot(p: SimPlayer, now: number): PlayerSnapshot {
    const enc = this.encounterFor(p);
    const attack: AttackSnapshot | null = p.attack
      ? {
          type: p.attack.type,
          seq: p.attack.seq,
          dirX: p.attack.dirX,
          dirY: p.attack.dirY,
          windupEnd: p.attack.windupEnd,
          backswingEnd: p.attack.backswingEnd,
          enhancedTier: p.attack.enhancedTier
        }
      : null;
    const skill: SkillSnapshot | null = p.skill
      ? {
          type: p.skill.type,
          windupEnd: p.skill.windupEnd,
          backswingEnd: p.skill.backswingEnd
        }
      : null;
    const control: ControlSnapshot | null = p.control
      ? {
          type: p.control.type,
          until: p.control.until,
          sourceId: p.control.sourceId,
          resumeState: p.control.resumeState
        }
      : null;

    let comboRemainingMs = 0;
    if (p.comboCount > 0) {
      comboRemainingMs = p.comboPaused
        ? Math.ceil(p.comboPausedRemaining)
        : Math.max(0, Math.ceil(p.comboExpiresAt - now));
    }

    return {
      id: p.id,
      name: p.name,
      x: round3(p.x),
      y: round3(p.y),
      vx: round3(p.vx),
      vy: round3(p.vy),
      dirX: p.dirX,
      dirY: p.dirY,
      state: p.state,
      hp: Math.max(0, Math.round(p.hp)),
      qi: Math.floor(p.qi),
      dead: p.dead,
      connected: p.connected,
      encounterId: p.encounterId,
      grappleId: p.grappleId,
      control,
      enhancedTier: p.enhancedTier,
      cooldowns: {
        light: p.cooldowns.light,
        heavy: p.cooldowns.heavy,
        haqi: p.cooldowns.haqi,
        laowu: p.cooldowns.laowu
      },
      attack,
      skill,
      comboCount: p.comboCount,
      comboRemainingMs,
      comboPaused: p.comboPaused,
      invulnUntil: p.invulnUntil,
      respawnAt: p.respawnAt,
      detachEnd: p.detachEnd,
      readyQuarrel: p.readyQuarrel,
      readyBattle: p.readyBattle,
      encounterConfirm: p.encounterConfirm,
      isInitiator: enc ? enc.initiatorId === p.id : false,
      puffScale: p.state === "puff" ? C.PUFF_SCALE : 1
    };
  }
}
