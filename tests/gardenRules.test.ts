import { describe, expect, it } from "vitest";
import {
  GARDEN_RULES,
  attackDamage,
  clawDamage,
  faceTitle,
  facingWithinDot,
  gazeProgress,
  grappleResolve
} from "../client/src/garden/rules";
import { moraleGainFor, moveSpeedFactor } from "../client/src/garden/content";

describe("幸福花园规则：Kuku 版数值口径", () => {
  it("战意上限 105，士气上限 100", () => {
    expect(GARDEN_RULES.maxHp).toBe(105);
    expect(GARDEN_RULES.maxMorale).toBe(100);
  });

  it("视频锚点：士气 0/52/100 → 下爪伤害约 3/26/41", () => {
    expect(clawDamage(0)).toBe(3);
    expect(clawDamage(52)).toBe(26);
    expect(clawDamage(100)).toBe(41);
  });

  it("下爪伤害在 0–100 区间内单调不减", () => {
    let last = -1;
    for (let morale = 0; morale <= 100; morale++) {
      const damage = clawDamage(morale);
      expect(damage).toBeGreaterThanOrEqual(last);
      last = damage;
    }
  });

  it("满士气的一巴掌是暴击，重拍会更高", () => {
    expect(attackDamage(100, { crit: true })).toBe(66);
    expect(attackDamage(100, { heavy: true })).toBeGreaterThan(clawDamage(100));
    expect(attackDamage(100, { heavy: true, crit: true })).toBeGreaterThan(attackDamage(100, { heavy: true }));
  });

  it("对视 1 秒才会开战；移动/不对视/超距都清零", () => {
    expect(
      gazeProgress({ distance: 2.5, playerFacing: true, npcFacing: true, elapsedMs: 500, moving: false })
    ).toBeCloseTo(0.5);
    expect(
      gazeProgress({ distance: 2.5, playerFacing: true, npcFacing: true, elapsedMs: 1000, moving: false })
    ).toBe(1);
    expect(
      gazeProgress({ distance: 2.5, playerFacing: true, npcFacing: true, elapsedMs: 900, moving: true })
    ).toBe(0);
    expect(
      gazeProgress({ distance: 2.5, playerFacing: false, npcFacing: true, elapsedMs: 900, moving: false })
    ).toBe(0);
    expect(
      gazeProgress({ distance: 4, playerFacing: true, npcFacing: true, elapsedMs: 900, moving: false })
    ).toBe(0);
  });

  it("对视角度按 ±25° 判定", () => {
    expect(facingWithinDot(Math.cos((24 * Math.PI) / 180), 25)).toBe(true);
    expect(facingWithinDot(Math.cos((26 * Math.PI) / 180), 25)).toBe(false);
  });

  it("缠斗按点击差值结算，平局无伤害，差值再大也封顶 42", () => {
    expect(grappleResolve(10, 10)).toEqual({ winner: "draw", damage: 0, diff: 0 });
    expect(grappleResolve(12, 9)).toEqual({ winner: "self", damage: 14, diff: 3 });
    expect(grappleResolve(0, 37).damage).toBe(GARDEN_RULES.grapple.maxDamage);
    expect(grappleResolve(37, 0).damage).toBe(GARDEN_RULES.grapple.maxDamage);
  });

  it("缠斗防作弊口径：80ms 间隔与每方 37 次封顶", () => {
    expect(GARDEN_RULES.grapple.minClickIntervalMs).toBe(80);
    expect(GARDEN_RULES.grapple.maxClicks).toBe(37);
  });

  it("老吴快但少，内个慢但多；状态差时士气收益下降", () => {
    expect(GARDEN_RULES.q.castMs).toBeLessThan(GARDEN_RULES.c.castMs);
    expect(GARDEN_RULES.q.morale).toBeLessThan(GARDEN_RULES.c.morale);
    expect(moraleGainFor("q", false, false)).toBe(7);
    expect(moraleGainFor("c", false, false)).toBe(18);
    expect(moraleGainFor("c", true, true)).toBeLessThan(18);
  });

  it("生活状态只温和影响移速，不会饿死", () => {
    expect(moveSpeedFactor({ hunger: 100, water: 100, energy: 100, needLitter: 0 })).toBe(1);
    expect(moveSpeedFactor({ hunger: 5, water: 5, energy: 5, needLitter: 100 })).toBeGreaterThan(0.5);
    expect(moveSpeedFactor({ hunger: 5, water: 100, energy: 100, needLitter: 0 })).toBeLessThan(1);
  });

  it("面子称号随数值变化，不涉及付费变强", () => {
    expect(faceTitle(10)).toBe("小区新面孔");
    expect(faceTitle(35)).toBe("有点名堂的猫");
    expect(faceTitle(70)).toBe("幸福花园猫霸");
    expect(faceTitle(120)).toBe("幸福花园传说");
    expect(faceTitle(-1)).toBe("远近闻名的显眼包");
  });
});

