/**
 * 《幸福花园》本地猫生存档：面子、战绩、称号。
 * 只写 localStorage，不联网、不影响数值公平；P1 可原样映射到服务器存档。
 */

export interface GardenStats {
  wins: number;
  losses: number;
  escapes: number;
  hahaCount: number;
  grappleWins: number;
  events: number;
  duelsWatched: number;
  bestFace: number;
  streak: number;
  bestStreak: number;
  npcShares: number;
}

export interface GardenProfile {
  face: number;
  stats: GardenStats;
}

export const STORAGE_KEY = "catfight-garden-profile-v1";

export function defaultStats(): GardenStats {
  return {
    wins: 0,
    losses: 0,
    escapes: 0,
    hahaCount: 0,
    grappleWins: 0,
    events: 0,
    duelsWatched: 0,
    bestFace: 20,
    streak: 0,
    bestStreak: 0,
    npcShares: 0
  };
}

export function defaultProfile(): GardenProfile {
  return { face: 20, stats: defaultStats() };
}

function num(value: unknown, fallback: number, min = 0, max = 100000): number {
  const n = typeof value === "number" && Number.isFinite(value) ? value : fallback;
  return Math.min(max, Math.max(min, Math.round(n)));
}

export function loadProfile(): GardenProfile {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProfile();
    const parsed = JSON.parse(raw) as Partial<GardenProfile> | null;
    const base = defaultProfile();
    if (!parsed || typeof parsed !== "object") return base;
    const s = (parsed.stats ?? {}) as Partial<GardenStats>;
    return {
      face: num(parsed.face, base.face, -999, 999),
      stats: {
        wins: num(s.wins, 0),
        losses: num(s.losses, 0),
        escapes: num(s.escapes, 0),
        hahaCount: num(s.hahaCount, 0),
        grappleWins: num(s.grappleWins, 0),
        events: num(s.events, 0),
        duelsWatched: num(s.duelsWatched, 0),
        bestFace: num(s.bestFace, 20, -999, 999),
        streak: num(s.streak, 0),
        bestStreak: num(s.bestStreak, 0),
        npcShares: num(s.npcShares, 0)
      }
    };
  } catch {
    return defaultProfile();
  }
}

export function saveProfile(profile: GardenProfile): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // 隐私模式 / 存储满：不影响本局。
  }
}

export function clearProfile(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export interface GardenTitle {
  id: string;
  name: string;
  desc: string;
  unlocked: (profile: GardenProfile) => boolean;
}

/** 专属称号：对应参考视频评论区“排位模式 / 专属称号”的呼声，P0 先用本地成就解锁。 */
export const GARDEN_TITLES: GardenTitle[] = [
  { id: "newcomer", name: "小区新面孔", desc: "刚搬进幸福花园", unlocked: () => true },
  { id: "firstWin", name: "首战告捷", desc: "赢下第一场猫猫斗", unlocked: (p) => p.stats.wins >= 1 },
  { id: "streak3", name: "三连胜", desc: "最高连胜达到 3 场", unlocked: (p) => p.stats.bestStreak >= 3 },
  { id: "hahaMaster", name: "哈气大师", desc: "哈气防反成功 10 次", unlocked: (p) => p.stats.hahaCount >= 10 },
  { id: "grappleKing", name: "缠斗王", desc: "缠斗获胜 3 次", unlocked: (p) => p.stats.grappleWins >= 3 },
  { id: "eventWitness", name: "神人见证者", desc: "亲历 10 个随机神人事件", unlocked: (p) => p.stats.events >= 10 },
  { id: "spectator", name: "爱看热闹", desc: "围观 5 场猫猫互殴", unlocked: (p) => p.stats.duelsWatched >= 5 },
  { id: "catFish", name: "喵友", desc: "被别的猫投喂 3 次小鱼干", unlocked: (p) => p.stats.npcShares >= 3 },
  { id: "face60", name: "幸福花园猫霸", desc: "历史最高面子达到 60", unlocked: (p) => p.stats.bestFace >= 60 },
  { id: "face100", name: "幸福花园传说", desc: "历史最高面子达到 100", unlocked: (p) => p.stats.bestFace >= 100 },
  { id: "neverSayDie", name: "屡败屡战", desc: "被拍飞 5 次仍然在小区晃悠", unlocked: (p) => p.stats.losses >= 5 },
  { id: "runner", name: "溜之大吉", desc: "长按 T 成功逃跑 3 次", unlocked: (p) => p.stats.escapes >= 3 }
];

export function unlockedTitles(profile: GardenProfile): GardenTitle[] {
  return GARDEN_TITLES.filter((title) => title.unlocked(profile));
}
