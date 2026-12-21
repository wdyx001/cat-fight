import { describe, expect, it } from "vitest";
import { GARDEN_TITLES, defaultProfile, unlockedTitles, type GardenProfile } from "../client/src/garden/profile";

function profileWith(patch: Partial<GardenProfile["stats"]> & { face?: number } = {}): GardenProfile {
  const p = defaultProfile();
  const { face, ...stats } = patch;
  if (face !== undefined) p.face = face;
  Object.assign(p.stats, stats);
  return p;
}

describe("幸福花园 v0.2 战绩与称号（v0.2）", () => {
  it("新档案默认只有「小区新面孔」，面子 20", () => {
    const p = defaultProfile();
    expect(p.face).toBe(20);
    expect(unlockedTitles(p).map((t) => t.id)).toEqual(["newcomer"]);
  });

  it("首胜 / 三连胜 / 缠斗王 / 哈气大师按战绩解锁", () => {
    expect(unlockedTitles(profileWith({ wins: 1 })).map((t) => t.id)).toContain("firstWin");
    expect(unlockedTitles(profileWith({ bestStreak: 3 })).map((t) => t.id)).toContain("streak3");
    expect(unlockedTitles(profileWith({ grappleWins: 3 })).map((t) => t.id)).toContain("grappleKing");
    expect(unlockedTitles(profileWith({ hahaCount: 10 })).map((t) => t.id)).toContain("hahaMaster");
  });

  it("事件见证者 / 爱看热闹 / 喵友按生活与围观战绩解锁", () => {
    const ids = unlockedTitles(profileWith({ events: 10, duelsWatched: 5, npcShares: 3 })).map((t) => t.id);
    expect(ids).toEqual(expect.arrayContaining(["eventWitness", "spectator", "catFish"]));
  });

  it("面子 60 / 100 解锁猫霸与传说，但不会直接加战力", () => {
    expect(unlockedTitles(profileWith({ bestFace: 60 })).map((t) => t.id)).toContain("face60");
    expect(unlockedTitles(profileWith({ bestFace: 99 })).map((t) => t.id)).not.toContain("face100");
    expect(unlockedTitles(profileWith({ bestFace: 100 })).map((t) => t.id)).toContain("face100");
  });

  it("称号 ID 不重复，且每个称号都有可读说明", () => {
    const ids = GARDEN_TITLES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const title of GARDEN_TITLES) {
      expect(title.name.length).toBeGreaterThan(1);
      expect(title.desc.length).toBeGreaterThan(3);
    }
  });
});
