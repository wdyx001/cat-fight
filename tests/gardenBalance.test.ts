import { describe, expect, it } from "vitest";
import { AI_DIFFICULTY_OPTIONS, AI_TUNING, NPC_CAT_DEFS } from "../client/src/garden/content";
import { GARDEN_RULES, attackDamage, clawDamage } from "../client/src/garden/rules";

describe("v0.3 对手 AI 难度与数值（gardenBalance）", () => {
  it("默认「标准」把旧版 AI 数值整体下调，而不是加强", () => {
    const normal = AI_TUNING.normal;
    expect(normal.skill).toBeLessThan(1);
    expect(normal.aggression).toBeLessThan(1);
    expect(normal.healer).toBeLessThan(1);
    expect(normal.reaction).toBeLessThan(1);
    expect(normal.cooldown).toBeGreaterThan(1);
    expect(normal.npcDuel).toBeLessThanOrEqual(1);
  });

  it("轻松 < 标准 < 困难：技能、进攻性、反应、冷却三档单调", () => {
    const { easy, normal, hard } = AI_TUNING;
    expect(easy.skill).toBeLessThan(normal.skill);
    expect(normal.skill).toBeLessThan(hard.skill);
    expect(easy.aggression).toBeLessThan(normal.aggression);
    expect(normal.aggression).toBeLessThan(hard.aggression);
    expect(easy.reaction).toBeLessThan(normal.reaction);
    expect(normal.reaction).toBeLessThan(hard.reaction);
    expect(easy.cooldown).toBeGreaterThan(normal.cooldown);
    expect(normal.cooldown).toBeGreaterThan(hard.cooldown);
    expect(easy.healMax).toBeLessThan(normal.healMax);
    expect(AI_DIFFICULTY_OPTIONS.map((o) => o.value)).toEqual(["easy", "normal", "hard"]);
  });

  it("困难档回到并略高于旧版 NPC 数值，标准档等效 skill 不超过 0.6", () => {
    const maxSkill = Math.max(...NPC_CAT_DEFS.map((d) => d.skill));
    expect(maxSkill * AI_TUNING.hard.skill).toBeGreaterThan(maxSkill);
    expect(maxSkill * AI_TUNING.normal.skill).toBeLessThanOrEqual(0.6);
    // 难度只影响 AI 行为与概率，不改玩家与对手的伤害公式（仍严格按视频锚点）。
    expect(clawDamage(0)).toBe(3);
    expect(clawDamage(52)).toBe(26);
    expect(clawDamage(100)).toBe(41);
    expect(GARDEN_RULES.maxHp).toBe(105);
    expect(attackDamage(100, { crit: true })).toBe(66);
    expect(attackDamage(13, { heavy: true })).toBe(15);
  });
});
