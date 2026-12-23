/**
 * 《猫咪打架：幸福花园》P0 的纯规则层。
 *
 * 这里不依赖 Three.js / DOM，既给浏览器端使用，也方便 Vitest 直接覆盖
 * “士气 → 下爪伤害 → 满士气暴击”“缠斗计数结算”“对视角度判定”等核心口径。
 */

export const GARDEN_RULES = {
  maxHp: 105,
  maxMorale: 100,
  gazeMs: 1000,
  gazeRadius: 3.4,
  gazeHalfAngleDeg: 25,
  noticeRadius: 4.8,
  noticeHalfAngleDeg: 38,

  q: { morale: 7, castMs: 450, cooldownMs: 220 },
  c: { morale: 18, castMs: 1050, cooldownMs: 350 },
  x: {
    activeStartMs: 80,
    activeEndMs: 420,
    totalMs: 560,
    cooldownMs: 2200,
    counterWindowMs: 2500,
    staggerMs: 750,
    moraleGain: 6
  },
  g: { castMs: 1350, heal: 28, cooldownMs: 4000 },
  attack: {
    lightWindupMs: 160,
    lightRecoveryMs: 300,
    heavyWindupMs: 240,
    heavyRecoveryMs: 420,
    heavyMultiplier: 1.45,
    heavyFlat: 2,
    critMultiplier: 1.6,
    /** 攻击（命中或落空）后消耗的士气：轻拍 / 重拍。 */
    lightMoraleCost: 4,
    heavyMoraleCost: 7,
    range: 3.3
  },
  hitStaggerMs: 320,
  escapeHoldMs: 1500,
  grapple: {
    holdMs: 650,
    durationMs: 3000,
    minClickIntervalMs: 80,
    maxClicks: 37,
    baseDamage: 10,
    perDiff: 1.4,
    maxDamage: 42,
    winnerMorale: 18,
    winnerFace: 2,
    loserStaggerMs: 1200
  },
  face: {
    win: 5,
    lose: -3,
    escape: -3,
    hahakiSuccess: 1,
    residentKick: -3,
    residentGift: 1,
    residentHappy: 1,
    residentAngry: -1,
    litterSeen: -2
  },
  battleCooldownMs: 3500,
  npcRecoverMs: 7000
} as const;

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function clampMorale(morale: number): number {
  return clamp(morale, 0, GARDEN_RULES.maxMorale);
}

/**
 * 视频里的三个锚点：士气 0 → ≈3，52 → ≈26，100 → ≈41。
 * 用两段线性插值保证单调，并且玩家一眼能看懂。
 */
export function clawDamage(morale: number): number {
  const m = clampMorale(morale);
  if (m <= 52) return Math.round(3 + (23 / 52) * m);
  return Math.round(26 + (15 / 48) * (m - 52));
}

export interface AttackModifiers {
  heavy?: boolean;
  crit?: boolean;
}

export function attackDamage(morale: number, modifiers: AttackModifiers = {}): number {
  let base = clawDamage(morale);
  if (modifiers.heavy) {
    base = Math.round(base * GARDEN_RULES.attack.heavyMultiplier + GARDEN_RULES.attack.heavyFlat);
  }
  if (modifiers.crit) {
    base = Math.round(base * GARDEN_RULES.attack.critMultiplier);
  }
  return base;
}

/** 返回 0–1 的“已经对视了多久”，不满足条件就是 0。 */
export function gazeProgress(opts: {
  distance: number;
  playerFacing: boolean;
  npcFacing: boolean;
  elapsedMs: number;
  moving: boolean;
}): number {
  if (opts.moving) return 0;
  if (opts.distance > GARDEN_RULES.gazeRadius) return 0;
  if (!opts.playerFacing || !opts.npcFacing) return 0;
  return clamp(opts.elapsedMs / GARDEN_RULES.gazeMs, 0, 1);
}

export function facingWithinDot(dot: number, halfAngleDeg: number): boolean {
  return dot >= Math.cos((halfAngleDeg * Math.PI) / 180);
}

export interface GrappleResult {
  winner: "self" | "enemy" | "draw";
  damage: number;
  diff: number;
}

/** 缠斗：点击差值决定伤害，平局双方弹开。 */
export function grappleResolve(selfClicks: number, enemyClicks: number): GrappleResult {
  const a = clamp(Math.floor(selfClicks), 0, GARDEN_RULES.grapple.maxClicks);
  const b = clamp(Math.floor(enemyClicks), 0, GARDEN_RULES.grapple.maxClicks);
  const diff = a - b;
  if (diff === 0) return { winner: "draw", damage: 0, diff: 0 };
  const damage = Math.min(
    GARDEN_RULES.grapple.maxDamage,
    GARDEN_RULES.grapple.baseDamage + Math.floor(Math.abs(diff) * GARDEN_RULES.grapple.perDiff)
  );
  return { winner: diff > 0 ? "self" : "enemy", damage, diff };
}

export function faceTitle(face: number): string {
  if (face >= 100) return "幸福花园传说";
  if (face >= 60) return "幸福花园猫霸";
  if (face >= 30) return "有点名堂的猫";
  if (face >= 0) return "小区新面孔";
  return "远近闻名的显眼包";
}
