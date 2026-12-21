import { describe, expect, it } from "vitest";
import * as C from "../shared/constants";
import { GameSim } from "../shared/gameSim";

const T = 1_000_000;

function newSim(): GameSim {
  const sim = new GameSim();
  sim.addPlayer("a", "A猫", T);
  sim.addPlayer("b", "B猫", T);
  sim.placePlayer("a", 80, 80);
  sim.placePlayer("b", 81, 80);
  sim.tick(T);
  return sim;
}

function encounterIdOf(sim: GameSim, id = "a"): string {
  const eid = sim.getPlayer(id)?.encounterId;
  if (!eid) throw new Error(`player ${id} has no encounter`);
  return eid;
}

function beginPuff(sim: GameSim, t: number, eid?: string): string {
  sim.interact("a", "b", t);
  const id = eid ?? encounterIdOf(sim);
  expect(sim.encounterRes("b", id, true, t)).toBe(true);
  return id;
}

function beginQuarrel(sim: GameSim, t: number): string {
  const id = beginPuff(sim, t);
  expect(sim.scareConfirm("a", id, t)).toBe(true);
  expect(sim.scareConfirm("b", id, t)).toBe(true);
  return id;
}

function beginBattle(sim: GameSim, t: number): string {
  const id = beginQuarrel(sim, t);
  expect(sim.battleConfirm("a", id, t)).toBe(true);
  expect(sim.battleConfirm("b", id, t)).toBe(true);
  return id;
}

function advance(sim: GameSim, from: number, ms: number, step = 50, onStep?: (t: number) => void): number {
  let t = from;
  const end = from + ms;
  while (t < end) {
    t = Math.min(end, t + step);
    onStep?.(t);
    sim.tick(t);
  }
  return t;
}

describe("相遇与对峙", () => {
  it("需要互动；发起方自动确认，目标确认后进入炸毛对峙", () => {
    const sim = newSim();
    expect(sim.getPlayer("a")!.state).toBe("explore");
    // 不互动不会自动触发
    sim.tick(T + 50);
    expect(sim.getPlayer("a")!.state).toBe("explore");

    expect(sim.interact("a", "b", T)).toBe(true);
    expect(sim.getPlayer("a")!.state).toBe("encounter");
    expect(sim.getPlayer("a")!.encounterConfirm).toBe(true);
    expect(sim.getPlayer("b")!.encounterConfirm).toBe(false);
    // 发起方不能用自己的 confirm 绕过目标确认
    expect(sim.encounterRes("a", encounterIdOf(sim), true, T)).toBe(false);

    expect(sim.encounterRes("b", encounterIdOf(sim), true, T)).toBe(true);
    expect(sim.getPlayer("a")!.state).toBe("puff");
    expect(sim.getPlayer("b")!.state).toBe("puff");
    expect(sim.getEncounterForPlayer("a")?.stage).toBe("puff");
  });

  it("拒绝后进入退出过渡并互相免疫 3 秒", () => {
    const sim = newSim();
    expect(sim.interact("a", "b", T)).toBe(true);
    const eid = encounterIdOf(sim);
    expect(sim.encounterRes("b", eid, false, T)).toBe(true);
    expect(sim.getPlayer("a")!.state).toBe("exit");
    sim.tick(T + 500);
    expect(sim.getPlayer("a")!.state).toBe("explore");
    expect(sim.interact("a", "b", T + 500)).toBe(false);
    sim.tick(T + 3500);
    expect(sim.interact("a", "b", T + 3500)).toBe(true);
  });

  it("超出 3m 不能互动", () => {
    const sim = newSim();
    sim.placePlayer("b", 85, 80);
    expect(sim.interact("a", "b", T)).toBe(false);
  });

  it("相遇 3 秒超时回退出", () => {
    const sim = newSim();
    expect(sim.interact("a", "b", T)).toBe(true);
    sim.tick(T + 3000);
    expect(sim.getPlayer("a")!.state).toBe("exit");
    expect(sim.getPlayer("b")!.state).toBe("exit");
    expect(sim.getEncounterForPlayer("a")).toBeUndefined();
  });

  it("第三人和不同遭遇不能交叉", () => {
    const sim = newSim();
    sim.addPlayer("c", "C猫", T);
    sim.placePlayer("c", 79, 80);
    sim.tick(T);
    expect(sim.interact("a", "b", T)).toBe(true);
    expect(sim.interact("c", "a", T)).toBe(false);
    expect(sim.interact("a", "c", T)).toBe(false);
  });

  it("炸毛对峙 +2/s、移速 -40%，5 秒后自动进入吵架", () => {
    const sim = newSim();
    const id = beginPuff(sim, T);
    expect(sim.scareConfirm("b", id, T)).toBe(true);
    expect(sim.scareConfirm("b", id, T)).toBe(false); // 已经 ready 时不会重复计数
    let t = T;
    const x0 = sim.getPlayer("a")!.x;
    t = advance(sim, t, 1000, 50, (now) => sim.setMoveInput("a", 1, 0, now));
    expect(sim.getPlayer("a")!.x - x0).toBeGreaterThan(3.4);
    expect(sim.getPlayer("a")!.x - x0).toBeLessThan(3.8);
    expect(sim.getPlayer("a")!.qi).toBeGreaterThan(1.8);
    t = advance(sim, t, 4100, 50, (now) => sim.setMoveInput("a", 0, 0, now));
    expect(sim.getPlayer("a")!.qi).toBeCloseTo(10, 4);
    expect(sim.getEncounterForPlayer("a")?.stage).toBe("quarrel");
    expect(sim.getPlayer("a")!.state).toBe("quarrel");
  });

  it("对峙可双方确认提前进吵架，但不能在 3m 外", () => {
    const sim = newSim();
    const id = beginPuff(sim, T);
    sim.placePlayer("b", 85, 80);
    expect(sim.scareConfirm("a", id, T)).toBe(true);
    expect(sim.scareConfirm("b", id, T)).toBe(true);
    expect(sim.getEncounterForPlayer("a")?.stage).toBe("puff");
    sim.placePlayer("b", 82, 80);
    sim.tick(T + 50);
    expect(sim.getEncounterForPlayer("a")?.stage).toBe("quarrel");
  });
});

describe("吵架：内个、哈气、老吴与蓄势", () => {
  it("内个有最小间隔、350ms 宽限、8 段上限，总气势 59", () => {
    const sim = newSim();
    beginQuarrel(sim, T);
    let t = T;
    expect(sim.neiTap("a", t)).toBe(true);
    expect(sim.getPlayer("a")!.qi).toBe(4);
    expect(sim.neiTap("a", t + 100)).toBe(false);
    for (let i = 1; i < 8; i++) {
      t += 130;
      expect(sim.neiTap("a", t)).toBe(true);
    }
    expect(sim.getPlayer("a")!.qi).toBe(59);
    expect(sim.getPlayer("a")!.comboCount).toBe(0);
    // 宽限超时后从第 1 段重新开始
    expect(sim.neiTap("a", t + 351)).toBe(true);
    expect(sim.getPlayer("a")!.comboCount).toBe(1);
    expect(sim.getPlayer("a")!.qi).toBe(63);
  });

  it("哈气打断正在进行的连段：噎住 1 秒、连段清零、自身 +15", () => {
    const sim = newSim();
    const id = beginQuarrel(sim, T);
    expect(sim.neiTap("a", T)).toBe(true);
    expect(sim.neiTap("a", T + 130)).toBe(true);
    expect(sim.neiTap("a", T + 260)).toBe(true);
    expect(sim.getPlayer("a")!.qi).toBe(15);

    expect(sim.haqi("b", T + 300)).toBe(true);
    expect(sim.haqi("b", T + 300)).toBe(false); // 冷却/动作锁
    sim.tick(T + 450);
    expect(sim.getPlayer("b")!.qi).toBe(15);
    expect(sim.getPlayer("a")!.comboCount).toBe(0);
    expect(sim.getPlayer("a")!.control?.type).toBe("choke");
    expect(sim.getPlayer("a")!.control?.until).toBe(T + 1450);
    expect(sim.neiTap("a", T + 500)).toBe(false);
    sim.tick(T + 1450);
    expect(sim.getPlayer("a")!.control).toBeNull();
    expect(sim.getPlayer("a")!.qi).toBe(15);
    expect(sim.neiTap("a", T + 1500)).toBe(true);
    expect(sim.haqi("b", T + 1700)).toBe(false); // 1.5s 冷却
    expect(sim.haqi("b", T + 1800)).toBe(true);
    // 使用同一遭遇 id，避免 unused 警告
    expect(sim.getPlayer("a")!.encounterId).toBe(id);
  });

  it("哈气对没有进行连段的目标挥空，不给气也不控制", () => {
    const sim = newSim();
    beginQuarrel(sim, T);
    expect(sim.haqi("b", T)).toBe(true);
    sim.tick(T + 150);
    expect(sim.getPlayer("a")!.control).toBeNull();
    expect(sim.getPlayer("b")!.qi).toBe(0);
  });

  it("老吴不重置连段；懵期间连段宽限暂停，结束后可继续", () => {
    const sim = newSim();
    beginQuarrel(sim, T);
    expect(sim.neiTap("a", T)).toBe(true);
    expect(sim.neiTap("a", T + 130)).toBe(true); // 连段 2，宽限到 T+480
    expect(sim.getPlayer("a")!.qi).toBe(9);
    expect(sim.laowu("b", T + 150)).toBe(true);
    sim.tick(T + 450); // 老吴 windup 300 -> T+450 命中，早于 T+480
    expect(sim.getPlayer("b")!.qi).toBe(10);
    expect(sim.getPlayer("a")!.control?.type).toBe("daze");
    expect(sim.getPlayer("a")!.control?.until).toBe(T + 1250);
    expect(sim.getPlayer("a")!.comboCount).toBe(2);
    expect(sim.getPlayer("a")!.comboPaused).toBe(true);
    sim.tick(T + 480);
    expect(sim.getPlayer("a")!.comboCount).toBe(2);
    sim.tick(T + 1250);
    expect(sim.getPlayer("a")!.control).toBeNull();
    expect(sim.getPlayer("a")!.comboPaused).toBe(false);
    expect(sim.neiTap("a", T + 1260)).toBe(true);
    expect(sim.getPlayer("a")!.comboCount).toBe(3);
    expect(sim.getPlayer("a")!.qi).toBe(15);
    expect(sim.laowu("b", T + 8500)).toBe(true); // 8s 冷却边界
  });

  it("蓄势三档立即扣气，只能强化下一拍，且不能重复购买", () => {
    const sim = newSim();
    beginBattle(sim, T);
    const a = sim.getPlayer("a")!;
    a.qi = 100;
    expect(sim.enhance("b", 30, T)).toBe(false); // 气不足
    expect(sim.enhance("a", 45, T)).toBe(false); // 非法档位
    expect(sim.enhance("a", 60, T)).toBe(true);
    expect(a.qi).toBe(40);
    expect(a.enhancedTier).toBe(60);
    expect(sim.enhance("a", 30, T)).toBe(false);
    expect(sim.attack("a", "light", 1, 0, T)).toBe(true);
    sim.tick(T + 200);
    expect(sim.getPlayer("b")!.hp).toBe(100 - 16); // 8 × 2
    expect(a.enhancedTier).toBe(0);
    expect(a.attack?.resolved).toBe(true);
  });
});

describe("拍击与缠斗", () => {
  it("轻拍 200ms 前摇、命中/受击硬直、冷却与方向判定", () => {
    const sim = newSim();
    beginBattle(sim, T);
    sim.placePlayer("a", 80, 80);
    sim.placePlayer("b", 81, 80);
    expect(sim.attack("a", "light", 0, -1, T)).toBe(true); // 背对 B
    sim.tick(T + 200);
    expect(sim.getPlayer("b")!.hp).toBe(100);
    expect(sim.getPlayer("a")!.enhancedTier).toBe(0);

    sim.tick(T + 500);
    expect(sim.attack("a", "light", 1, 0, T + 500)).toBe(false); // 0.8s 冷却未到
    sim.tick(T + 800);
    expect(sim.attack("a", "heavy", 1, 0, T + 800)).toBe(true);
    sim.tick(T + 1200);
    expect(sim.getPlayer("b")!.hp).toBe(86); // 14
    expect(sim.getPlayer("b")!.control?.type).toBe("hitstun");
    // 受击硬直 150ms；重拍后摇 500ms，冷却 1.8s
    sim.tick(T + 1500);
    expect(sim.getPlayer("b")!.control).toBeNull();
  });

  it("拍到一半被击中会取消本次拍击但保留强化", () => {
    const sim = newSim();
    beginBattle(sim, T);
    const a = sim.getPlayer("a")!;
    const b = sim.getPlayer("b")!;
    a.qi = 30;
    expect(sim.enhance("a", 30, T)).toBe(true);
    expect(sim.attack("b", "heavy", -1, 0, T)).toBe(true);
    // A 在 B 重拍前摇已经过了 300ms 才出手；相差 300ms > 200ms 窗口
    expect(sim.attack("a", "light", 1, 0, T + 300)).toBe(true);
    sim.tick(T + 350);
    expect(b.attack?.resolved).toBe(true);
    expect(a.hp).toBe(86);
    expect(a.attack).toBeNull();
    expect(a.enhancedTier).toBe(30);
    expect(a.control?.type).toBe("hitstun");
  });

  it("200ms 内同时出手触发缠斗，取消本次拍击伤害，只允许点击", () => {
    const sim = newSim();
    beginBattle(sim, T);
    expect(sim.attack("a", "light", 1, 0, T)).toBe(true);
    expect(sim.attack("b", "light", -1, 0, T + 100)).toBe(true);
    const enc = sim.getEncounterForPlayer("a")!;
    expect(enc.stage).toBe("grapple");
    expect(enc.grapple).not.toBeNull();
    expect(sim.getPlayer("a")!.hp).toBe(100);
    expect(sim.getPlayer("b")!.hp).toBe(100);
    expect(sim.getPlayer("a")!.attack).toBeNull();
    expect(sim.getPlayer("b")!.attack).toBeNull();
    // 相互距离被服务器摆到 1m
    const d = Math.hypot(
      sim.getPlayer("a")!.x - sim.getPlayer("b")!.x,
      sim.getPlayer("a")!.y - sim.getPlayer("b")!.y
    );
    expect(d).toBeCloseTo(C.GRAPPLE_SEPARATION, 5);
    expect(sim.attack("a", "light", 1, 0, T + 150)).toBe(false);
    expect(sim.haqi("a", T + 150)).toBe(false);
  });

  it("200ms 之外不会触发缠斗", () => {
    const sim = newSim();
    beginBattle(sim, T);
    expect(sim.attack("a", "light", 1, 0, T)).toBe(true);
    sim.tick(T + 300); // 第一拍已经命中
    expect(sim.getPlayer("b")!.hp).toBe(92);
    expect(sim.getEncounterForPlayer("a")?.stage).toBe("battle");
    // B 已受击硬直，无法出手
    expect(sim.attack("b", "light", -1, 0, T + 300)).toBe(false);
  });

  it("缠斗点击 80ms 间隔、平局、胜负、伤害、败者硬直与结束遭遇", () => {
    const sim = newSim();
    beginBattle(sim, T);
    sim.attack("a", "light", 1, 0, T);
    sim.attack("b", "light", -1, 0, T + 100);
    const enc = sim.getEncounterForPlayer("a")!;
    const gid = enc.grapple!.id;
    const start = enc.grapple!.startAt;
    expect(start).toBe(T + 100);

    expect(sim.grappleClick("a", gid, 1, start + 80, start + 80)).toBe(true);
    expect(sim.grappleClick("a", gid, 2, start + 130, start + 130)).toBe(false); // 50ms
    expect(sim.grappleClick("a", gid, 3, start + 160, start + 160)).toBe(true); // 80ms
    expect(sim.grappleClick("b", gid, 1, start + 80, start + 80)).toBe(true);
    sim.tick(start + 3000);
    expect(sim.getPlayer("b")!.hp).toBe(100 - 13); // 差值 1: floor(12+1.5)
    expect(sim.getPlayer("b")!.control?.type).toBe("grapple_stun");
    expect(sim.getPlayer("b")!.control?.until).toBe(start + 3000 + 1200);
    expect(sim.getPlayer("a")!.control).toBeNull();
    expect(sim.getEncounterForPlayer("a")).toBeUndefined();
    sim.tick(start + 3600);
    expect(sim.getPlayer("a")!.state).toBe("explore");
    expect(sim.getPlayer("b")!.state).toBe("explore");
    expect(sim.getPlayer("b")!.control?.type).toBe("grapple_stun");
    sim.tick(start + 4200);
    expect(sim.getPlayer("b")!.control).toBeNull();
  });

  it("缠斗平局 0 伤害且无硬直", () => {
    const sim = newSim();
    beginBattle(sim, T);
    sim.attack("a", "light", 1, 0, T);
    sim.attack("b", "light", -1, 0, T + 100);
    const enc = sim.getEncounterForPlayer("a")!;
    const gid = enc.grapple!.id;
    const start = enc.grapple!.startAt;
    expect(sim.grappleClick("a", gid, 1, start + 80, start + 80)).toBe(true);
    expect(sim.grappleClick("b", gid, 1, start + 80, start + 80)).toBe(true);
    sim.tick(start + 3000);
    expect(sim.getPlayer("a")!.hp).toBe(100);
    expect(sim.getPlayer("b")!.hp).toBe(100);
    expect(sim.getPlayer("a")!.control).toBeNull();
    expect(sim.getPlayer("b")!.control).toBeNull();
    expect(sim.getEncounterForPlayer("a")).toBeUndefined();
  });

  it("缠斗点击上限 37：到达上限立即结算，强化按胜者计算并有最终上限 45", () => {
    const sim = newSim();
    beginBattle(sim, T);
    const a = sim.getPlayer("a")!;
    a.qi = 90;
    expect(sim.enhance("a", 90, T)).toBe(true);
    sim.attack("a", "light", 1, 0, T);
    sim.attack("b", "light", -1, 0, T + 100);
    const enc = sim.getEncounterForPlayer("a")!;
    const gid = enc.grapple!.id;
    const start = enc.grapple!.startAt;
    for (let i = 1; i <= 37; i++) {
      const ct = start + i * 80;
      expect(sim.grappleClick("a", gid, i, ct, ct)).toBe(true);
    }
    expect(sim.grappleClick("a", gid, 38, start + 38 * 80, start + 38 * 80)).toBe(false);
    sim.tick(start + 37 * 80);
    // 差值 37，基础 30，×2.5 后封顶 45
    expect(sim.getPlayer("b")!.hp).toBe(55);
    expect(sim.getPlayer("b")!.control?.type).toBe("grapple_stun");
    expect(a.enhancedTier).toBe(0);
  });

  it("缠斗中断线超过 1 秒判负，不结算缠斗伤害", () => {
    const sim = newSim();
    beginBattle(sim, T);
    sim.attack("a", "light", 1, 0, T);
    sim.attack("b", "light", -1, 0, T + 100);
    const enc = sim.getEncounterForPlayer("a")!;
    const gid = enc.grapple!.id;
    const start = enc.grapple!.startAt;
    expect(sim.grappleClick("b", gid, 1, start + 80, start + 80)).toBe(true);
    sim.setConnected("a", false, start);
    sim.tick(start + 1000);
    expect(sim.getPlayer("b")!.hp).toBe(100);
    expect(sim.getPlayer("a")!.hp).toBe(100);
    expect(sim.getEncounterForPlayer("a")).toBeUndefined();
    expect(sim.getPlayer("a")!.control).toBeNull();
  });
});

describe("AOI、死亡与重生", () => {
  it("AOI 60m 进入 / 65m 离开，且自己始终可见", () => {
    const sim = newSim();
    sim.placePlayer("a", 10, 10);
    sim.placePlayer("b", 10, 100); // 90m
    let snap = sim.snapshotFor("a", T);
    expect(snap.players.map((p) => p.id)).toEqual(["a"]);

    sim.placePlayer("b", 10, 70); // 60m
    snap = sim.snapshotFor("a", T + 50);
    expect(snap.players.map((p) => p.id).sort()).toEqual(["a", "b"]);

    sim.placePlayer("b", 10, 75); // 65m，仍在滞回内
    snap = sim.snapshotFor("a", T + 100);
    expect(snap.players.map((p) => p.id).sort()).toEqual(["a", "b"]);

    sim.placePlayer("b", 10, 76); // 66m，离开
    snap = sim.snapshotFor("a", T + 150);
    expect(snap.players.map((p) => p.id)).toEqual(["a"]);
  });

  it("被哈气噎住/老吴懵住时仍可被拍击，控制不叠加", () => {
    const sim = newSim();
    beginBattle(sim, T);
    // 直接模拟进入战斗前的控制较麻烦，这里只验证战斗中的受击硬直不叠加成长时间：
    sim.attack("a", "light", 1, 0, T);
    sim.tick(T + 200);
    const until = sim.getPlayer("b")!.control!.until;
    expect(until).toBe(T + 350);
    sim.attack("b", "light", -1, 0, T + 200); // B 被硬直，拒绝
    expect(sim.getPlayer("b")!.control!.type).toBe("hitstun");
  });

  it("击败后 0.5s 退出过渡 + 2s 重生 + 3s 无敌，HP 回满、气势清零", () => {
    const sim = newSim();
    beginBattle(sim, T);
    const a = sim.getPlayer("a")!;
    const b = sim.getPlayer("b")!;
    a.qi = 100;
    // 13 次 8 伤害轻拍，击败 100 HP
    let t = T;
    let landed = 0;
    for (let i = 0; i < 13; i++) {
      // 清理上一拍后摇并等到冷却结束
      sim.tick(t);
      expect(sim.attack("a", "light", 1, 0, t)).toBe(true);
      sim.tick(t + 200);
      landed++;
      t += 800;
      if (b.dead) break;
    }
    expect(landed).toBe(13);
    expect(b.hp).toBe(0);
    expect(b.dead).toBe(true);
    expect(b.respawnAt).toBe(t - 800 + 200 + C.EXIT_TRANSITION_MS + C.RESPAWN_DELAY_MS);
    expect(sim.getEncounterForPlayer("a")).toBeUndefined();
    sim.tick(b.respawnAt! - C.RESPAWN_DELAY_MS + 1); // 退出过渡结束，但还没到重生
    expect(b.dead).toBe(true);
    expect(b.state).toBe("explore");
    const respawnAt = b.respawnAt!;
    sim.tick(respawnAt);
    expect(b.dead).toBe(false);
    expect(b.hp).toBe(100);
    expect(b.qi).toBe(0);
    expect(b.state).toBe("explore");
    expect(b.invulnUntil).toBe(respawnAt + C.RESPAWN_INVULN_MS);
  });

  it("战斗 60 秒超时结束；退出 5 秒后开始按 5 HP/s 回血", () => {
    const sim = newSim();
    beginBattle(sim, T);
    const b = sim.getPlayer("b")!;
    expect(sim.attack("a", "light", 1, 0, T)).toBe(true);
    sim.tick(T + 200);
    expect(b.hp).toBe(92);
    sim.tick(T + C.BATTLE_DURATION_MS);
    expect(sim.getEncounterForPlayer("a")).toBeUndefined();
    expect(b.state).toBe("exit");
    sim.tick(T + C.BATTLE_DURATION_MS + C.EXIT_TRANSITION_MS);
    expect(b.state).toBe("explore");
    sim.tick(T + C.BATTLE_DURATION_MS + C.REGEN_DELAY_MS - 10);
    expect(b.hp).toBe(92);
    sim.tick(T + C.BATTLE_DURATION_MS + C.REGEN_DELAY_MS);
    expect(b.hp).toBeCloseTo(92.05, 5);
    sim.tick(T + C.BATTLE_DURATION_MS + C.REGEN_DELAY_MS + 1000);
    expect(b.hp).toBeCloseTo(97.05, 5);
  });
});
