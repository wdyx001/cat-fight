// 猫咪打架 v1.1 的共享规则常量。
// 所有时间单位为毫秒，距离单位为米；服务器与客户端引用同一份文件。

export const TICK_MS = 50;
export const TICK_RATE = 20;
export const SNAPSHOT_RATE = 20;

export const ROOM_MAX_CLIENTS = 16;
export const MAP_SIZE = 160;
export const MAP_CENTER = MAP_SIZE / 2;
export const PIXELS_PER_METER = 20;

// 8 个出生点，均匀分布在中心 25m 半径的圆环上。
// 同一点位第 9~16 位玩家会在径向上错开一点，避免完全重叠。
export const SPAWN_POINT_COUNT = 8;
export const SPAWN_RING_RADIUS = 25;

// AOI：进入 60m，离开 65m（每个观察者各自维护滞回）。
export const AOI_ENTER_RADIUS = 60;
export const AOI_LEAVE_RADIUS = 65;
export const EVENT_AOI_RADIUS = 60;

// 移动、遭遇、各阶段时长。
export const BASE_SPEED = 6;
export const PUFF_SPEED = 3.6;
export const ENCOUNTER_RANGE = 3;
export const ENCOUNTER_PROMPT_MS = 3000;
export const PUFF_DURATION_MS = 5000;
export const PUFF_QI_PER_SECOND = 2;
export const PUFF_SCALE = 1.5;
export const QUARREL_RANGE = 3;
export const QUARREL_DURATION_MS = 15000;
export const PUFF_LEASH_RANGE = 6;
export const PUFF_LEASH_GRACE_MS = 1500;
export const BATTLE_DURATION_MS = 60000;
export const DETACH_MS = 2000;
export const ENCOUNTER_COOLDOWN_MS = 3000;
export const EXIT_TRANSITION_MS = 500;
export const RESPAWN_DELAY_MS = 2000; // 退出过渡之后再等 2s
export const RESPAWN_INVULN_MS = 3000;
export const REGEN_DELAY_MS = 5000;
export const REGEN_HP_PER_SECOND = 5;
export const HP_MAX = 100;
export const QI_MAX = 100;

// 拍击。
export const LIGHT_SLAP = {
  windupMs: 200,
  backswingMs: 250,
  cooldownMs: 800,
  damage: 8,
  range: 2.2
} as const;
export const HEAVY_SLAP = {
  windupMs: 350,
  backswingMs: 500,
  cooldownMs: 1800,
  damage: 14,
  range: 2.5
} as const;
export const ATTACK_CONE_HALF_ANGLE_DEG = 45;
export const HITSTUN_MS = 150;

// 吵架技能。
export const HAQI = {
  windupMs: 150,
  backswingMs: 200,
  cooldownMs: 1500,
  range: 3,
  halfAngleDeg: 60,
  qiGain: 15,
  chokeMs: 1000
} as const;
export const LAOWU = {
  windupMs: 300,
  backswingMs: 200,
  cooldownMs: 8000,
  range: 4,
  halfAngleDeg: 60,
  qiGain: 10,
  dazeMs: 800
} as const;
export const NEI_MIN_INTERVAL_MS = 120;
export const NEI_GRACE_MS = 350;
export const NEI_MAX_SEGMENTS = 8;
export const NEI_QI_GAINS = [4, 5, 6, 7, 8, 9, 10, 10] as const;

// 蓄势与强化。
export const ENHANCE_TIERS = [30, 60, 90] as const;
export type EnhanceTier = 0 | 30 | 60 | 90;
export const ENHANCE_MULTIPLIER: Record<EnhanceTier, number> = {
  0: 1,
  30: 1.5,
  60: 2,
  90: 2.5
};

// 缠斗。
export const GRAPPLE_WINDOW_MS = 200;
export const GRAPPLE_DURATION_MS = 3000;
export const GRAPPLE_CLICK_MIN_INTERVAL_MS = 80;
export const GRAPPLE_CLICK_CAP = 37;
export const GRAPPLE_SEPARATION = 1; // 进入时双方相距 1m
export const GRAPPLE_PUSH_APART = 1.5;
export const GRAPPLE_LOSER_STUN_MS = 1200;
export const GRAPPLE_BASE_DAMAGE = 12;
export const GRAPPLE_DIFF_MULTIPLIER = 1.5;
export const GRAPPLE_BASE_DAMAGE_CAP = 30;
export const GRAPPLE_FINAL_DAMAGE_CAP = 45;

// 断线与时钟/反作弊容差。
export const DISCONNECT_ENCOUNTER_GRACE_MS = 5000;
export const DISCONNECT_GRAPPLE_GRACE_MS = 1000;
export const CLIENT_TIME_TOLERANCE_MS = 300;
export const NAME_MAX_LENGTH = 16;
export const EMOTE_MAX_LENGTH = 20;

export type PlayerState =
  | "explore"
  | "encounter"
  | "puff"
  | "quarrel"
  | "battle"
  | "grapple"
  | "exit";

export type ControlType = "choke" | "daze" | "hitstun" | "grapple_stun";
export type ControlResumeState = "explore" | "quarrel" | "battle";
export type EncounterStage = "encounter" | "puff" | "quarrel" | "battle" | "grapple";
export type AttackType = "light" | "heavy";
export type SkillType = "haqi" | "laowu";
