/**
 * 3D《幸福花园》P0 浏览器冒烟：
 * - 打开 garden.html，检查开始界面、捏脸、预览和主场景；
 * - 真正点击“进入幸福花园”，确认 3D 场景和 HUD 出现；
 * - 走近猫、对视 1 秒自动开战，按 Kuku 键位走一遍战斗操作；
 * - 核对至少 12 个随机神人事件、死亡爬起、第一人称切换；
 * - 全程收集 console error / pageerror。
 *
 * 依赖 playwright-core + 本机 Edge/Chrome；服务器用 `npm run dev` 或 `npm run dev:client`。
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const PAGE_URL = process.env.GARDEN_URL ?? "http://127.0.0.1:5173/garden.html";
const EDGE_CANDIDATES = [
  process.env.EDGE_PATH,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe"
].filter(Boolean);
const executablePath = EDGE_CANDIDATES.find((candidate) => candidate && fs.existsSync(candidate));
if (!executablePath) {
  console.error("找不到 Edge/Chrome。请设置 EDGE_PATH 后重试。");
  process.exit(2);
}

const artifacts = path.resolve(process.cwd(), "artifacts");
fs.mkdirSync(artifacts, { recursive: true });

const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ["--ignore-gpu-blocklist", "--enable-webgl", "--disable-dev-shm-usage"]
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1
});
const page = await context.newPage();
const errors = [];
const logs = [];
page.on("console", (message) => {
  if (message.type() === "error") errors.push(`console.error: ${message.text()}`);
  else if (message.type() === "warning") logs.push(`console.warn: ${message.text()}`);
});
page.on("pageerror", (error) => {
  errors.push(`pageerror: ${error.message}`);
  console.error("PAGEERROR", error.stack ?? error.message);
});
page.on("requestfailed", (request) => {
  if (!request.url().includes("favicon")) errors.push(`requestfailed: ${request.url()} ${request.failure()?.errorText}`);
});

const results = [];
function check(name, ok, detail = "") {
  results.push({ name, ok: Boolean(ok), detail });
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
}
async function shot(name) {
  await page.screenshot({ path: path.join(artifacts, name) });
}
async function waitGameTime(seconds, timeout = 25000) {
  const start = await page.evaluate(() => window.__garden.game.time);
  await page.waitForFunction(
    ({ t0, duration }) => window.__garden.game.time - t0 >= duration,
    { t0: start, duration: seconds },
    { timeout, polling: 50 }
  );
}
async function state() {
  return page.evaluate(() => {
    const g = window.__garden?.game;
    if (!g) return null;
    return {
      started: g.started,
      state: g.state,
      time: g.time,
      firstPerson: g.firstPerson,
      face: g.player.face,
      life: g.player.life,
      gazeNpc: g.gazeNpc?.def?.id ?? null,
      battle: g.battle
        ? {
            enemy: g.battle.enemy.name,
            selfHp: g.battle.self.hp,
            enemyHp: g.battle.enemy.hp,
            selfMorale: g.battle.self.morale,
            enemyMorale: g.battle.enemy.morale,
            selfAction: g.battle.self.action?.type ?? null,
            enemyAction: g.battle.enemy.action?.type ?? null,
            selfStagger: g.battle.self.stagger,
            enemyStagger: g.battle.enemy.stagger,
            selfCounterReady: g.battle.self.counterReady,
            grapple: g.battle.grapple
              ? { self: g.battle.grapple.selfClicks, enemy: g.battle.grapple.enemyClicks, t: g.battle.grapple.t }
              : null,
            finishing: g.battle.finishing
          }
        : null
    };
  });
}

try {
  await page.goto(PAGE_URL, { waitUntil: "networkidle" });
  await page.waitForFunction(() => Boolean(window.__garden));
  await page.waitForTimeout(900);
  await shot("garden-01-start.png");

  check("开始界面加载", await page.locator("#start-screen").isVisible());
  check("捏脸 7 组选项", (await page.locator("#customize-options .opt-row").count()) === 7);
  check("3D 预览 canvas 有内容", await page.evaluate(() => {
    const canvas = document.getElementById("preview-canvas");
    return Boolean(canvas) && canvas.width > 0 && canvas.height > 0;
  }));
  const beforeName = await page.locator("#cat-name").inputValue();
  await page.locator("#randomize-btn").click();
  await page.waitForTimeout(200);
  check("随机一只会刷新外观与名字", (await page.locator("#preview-canvas").isVisible()) && (await page.locator("#cat-name").inputValue()).length > 0);
  await shot("garden-02-customized.png");

  await page.locator("#start-btn").click();
  await page.waitForFunction(() => window.__garden?.game?.started === true);
  await waitGameTime(0.6);
  await shot("garden-03-explore.png");
  check("进入后状态为探索", (await state()).state === "explore", `name=${beforeName}`);
  check("HUD 可见", await page.locator("#hud").isVisible());
  check("3D 主循环运行", (await state()).time > 0.5);

  // 第一 / 第三人称。
  await page.keyboard.press("KeyV");
  await waitGameTime(0.15);
  check("V 切换到第一人称", (await state()).firstPerson === true);
  await shot("garden-04-first-person.png");
  await page.keyboard.press("KeyV");
  await waitGameTime(0.15);

  // 事件清单。
  const eventIds = await page.evaluate(() => window.__garden.game.debugGetEventIds());
  check("至少 12 个随机神人事件", eventIds.length >= 12, eventIds.join(","));

  // 走近陪练猫，盯 1 秒自动开战（不直接调用 debugStartBattle，走真实注视逻辑）。
  await page.evaluate(() => window.__garden.game.debugPlaceNearNpc("peilian", 2.8));
  await page.waitForFunction(() => window.__garden.game.state === "battle", null, { timeout: 8000 });
  await waitGameTime(0.35);
  check("对视 1 秒自动开战", (await state()).state === "battle");
  await shot("garden-05-battle-start.png");

  // 战斗数值：直接读规则函数的 UI 呈现，不注入胜利。
  const initialBattle = await state();
  check("战斗初始战意 105 / 士气 0", initialBattle.battle.selfHp === 105 && initialBattle.battle.selfMorale === 0);
  // 验证操作机制时让陪练猫暂停 AI，避免 Q 被随机哈气打断导致断言不稳定。
  await page.evaluate(() => window.__garden.game.debugSetEnemyPassive(true));

  // 老吴加士气。
  await page.keyboard.press("KeyQ");
  await waitGameTime(0.52);
  const afterQ = await state();
  check("Q 老吴增加士气", afterQ.battle.selfMorale === 7, `morale=${afterQ.battle.selfMorale}`);

  // F 轻拍一次，确认实际掉血。
  await page.keyboard.press("KeyF");
  await waitGameTime(0.38);
  const afterF = await state();
  check("F 轻拍命中并按士气造成伤害", afterF.battle.enemyHp < initialBattle.battle.enemyHp, `enemyHp=${afterF.battle.enemyHp}`);
  await waitGameTime(0.12);

  // G 口香糖回血。
  await page.evaluate(() => window.__garden.game.debugSetFighter("self", { hp: 60 }));
  await waitGameTime(0.05);
  await page.keyboard.press("KeyG");
  await waitGameTime(1.42);
  const afterG = await state();
  check("G 口香糖回复战意", afterG.battle.selfHp > 60, `selfHp=${afterG.battle.selfHp}`);

  // 敌方出爪，X 在判定窗口内哈气：不掉血并拿到反击窗口。
  const beforeBlock = await state();
  await page.evaluate(() => window.__garden.game.debugSetEnemyPassive(true));
  // 等上一个动作（G）彻底结束后再按 X，避免偶发丢键导致哈气没起手。
  await page.waitForFunction(() => window.__garden.game.battle?.self.action === null, null, { timeout: 3000 });
  await page.keyboard.press("KeyX");
  await page.waitForFunction(() => window.__garden.game.battle?.self.action?.type === "x", null, { timeout: 2000 });
  // 立即让敌方出爪（轻拍前摇 160ms，会在哈气 80–420ms 的有效窗口内命中）。
  // 这里不再额外等待：慢速无头渲染下 waitGameTime(0.1) 可能实际过了 200ms+，会把出爪拖出有效窗口。
  await page.evaluate(() => window.__garden.game.debugEnemyStartAttack());
  await waitGameTime(0.22);
  const afterBlock = await state();
  check(
    "X 哈气防住出爪",
    afterBlock.battle.selfHp === beforeBlock.battle.selfHp &&
      afterBlock.battle.selfCounterReady > 0 &&
      afterBlock.battle.enemyAction === null,
    `selfHp=${afterBlock.battle.selfHp} enemyAction=${afterBlock.battle.enemyAction}`
  );
  await page.evaluate(() => window.__garden.game.debugSetEnemyPassive(true));
  await waitGameTime(2.35);

  // 敌方读条内个，玩家按 X 哈气，打断并拿到“重拍”反击窗口。
  await page.evaluate(() => window.__garden.game.debugEnemyStartCast("c"));
  await waitGameTime(0.05);
  await page.keyboard.press("KeyX");
  await waitGameTime(0.08);
  const afterX = await state();
  check(
    "X 哈气打断施法并进入免费反击窗口",
    afterX.battle.enemyAction === null && afterX.battle.selfCounterReady > 0 && (await page.locator("#f-key-name").textContent()) === "重拍",
    `counterReady=${afterX.battle.selfCounterReady.toFixed(2)} enemyAction=${afterX.battle.enemyAction}`
  );
  await shot("garden-06-hahaki-counter.png");
  // debugEnemyStartCast 会把 AI 冷却恢复成正常值，这里重新把陪练猫设为被动，避免后续操作被随机打断。
  await page.evaluate(() => window.__garden.game.debugSetEnemyPassive(true));
  await waitGameTime(0.55);
  await page.keyboard.press("KeyF");
  await waitGameTime(0.55);
  const afterHeavy = await state();
  check("哈气后的重拍命中", afterHeavy.battle && afterHeavy.battle.enemyHp < afterF.battle.enemyHp, `enemyHp=${afterHeavy.battle?.enemyHp}`);
  await waitGameTime(0.25);

  // 直接设置满士气，验证“下一巴掌必暴击”的 UI / 规则，再拍出去。
  await page.evaluate(() => window.__garden.game.debugSetFighter("self", { morale: 100 }));
  await waitGameTime(0.12);
  check("满士气 UI 显示暴击", (await page.locator("#battle-self-crit").isVisible()) && (await page.locator("#f-key-name").textContent()) === "暴击");
  await shot("garden-07-crit-ready.png");

  await page.keyboard.press("KeyF");
  await waitGameTime(0.4);
  const afterCrit = await state();
  check("满士气出爪后士气清空", afterCrit.battle ? afterCrit.battle.selfMorale === 0 : true, `state=${afterCrit.state}`);
  await shot("garden-08-crit-hit.png");
  await waitGameTime(0.25);

  // 缠斗：长按 F 进入，随后连点。
  if ((await state()).battle && !(await state()).battle.grapple) {
    await page.keyboard.down("KeyF");
    await waitGameTime(0.8);
    const grappleState = await state();
    check("长按 F 举爪进入缠斗", Boolean(grappleState.battle?.grapple), JSON.stringify(grappleState.battle?.grapple));
    await page.keyboard.up("KeyF");
    if (grappleState.battle?.grapple) {
      const rate = await page.evaluate(() => {
        const g = window.__garden.game;
        const before = g.battle.grapple.selfClicks;
        for (let i = 0; i < 80; i++) g.actionDown("f");
        return { before, after: g.battle.grapple.selfClicks };
      });
      check("缠斗狂点有 80ms 限频", rate.after - rate.before <= 1, `${rate.before} → ${rate.after}`);
      for (let i = 0; i < 12; i++) {
        await page.keyboard.press("KeyF");
        await waitGameTime(0.09);
        if (i === 5) await shot("garden-09-grapple.png");
      }
      await waitGameTime(2.2);
      const afterGrapple = await state();
      check("缠斗 3 秒后开始结算", !afterGrapple.battle || !afterGrapple.battle.grapple);
    }
  }

  // 测试长按 T 逃跑。若刚才缠斗已经把对面拍趴，就再开一局来验证。
  if (!(await state()).battle) {
    await page.waitForFunction(() => window.__garden.game.state === "explore", null, { timeout: 5000 });
    const startedNew = await page.evaluate(() => window.__garden.game.debugStartBattle("louzhang"));
    if (startedNew) {
      await page.evaluate(() => window.__garden.game.debugSetEnemyPassive(true));
      await waitGameTime(0.2);
    }
  }
  if ((await state()).battle) {
    await page.evaluate(() => window.__garden.game.debugSetEnemyPassive(true));
    await waitGameTime(1.45);
    await page.keyboard.down("KeyT");
    await waitGameTime(1.65);
    await page.keyboard.up("KeyT");
    await waitGameTime(0.25);
    const afterEscape = await state();
    check("长按 T 逃跑成功", afterEscape.state === "explore" || afterEscape.state === "down", `state=${afterEscape.state}`);
    await shot("garden-10-after-escape.png");
  } else {
    check("长按 T 逃跑成功", false, "无法进入可逃跑的战斗状态");
  }

  // 事件手动触发一次，确认播报 + 食物/心情效果。
  const eventState = await page.evaluate(() => {
    const g = window.__garden.game;
    if (g.state !== "explore") return { ran: false, state: g.state };
    const before = { mood: g.player.life.mood, count: g.world.interactables.length };
    const ran = g.debugTriggerEvent("deliverySpill");
    return {
      ran,
      state: g.state,
      title: document.getElementById("event-title")?.textContent,
      before,
      after: { mood: g.player.life.mood, count: g.world.interactables.length },
      bannerVisible: !document.getElementById("event-banner")?.classList.contains("hidden")
    };
  });
  if (eventState.ran) {
    check("随机事件有顶部播报", eventState.bannerVisible && Boolean(eventState.title), eventState.title);
    check("随机事件有实际效果（生成食物）", eventState.after.count > eventState.before.count, `${eventState.before.count} → ${eventState.after.count}`);
    await waitGameTime(0.3);
    await shot("garden-11-event.png");
  } else {
    check("随机事件能在探索状态触发", false, `当前 state=${eventState.state}`);
  }

  // 生活互动：传送到猫饭盆旁边按 E，观察饱食变化。
  if ((await state()).state === "explore") {
    const interaction = await page.evaluate(async () => {
      const g = window.__garden.game;
      g.debugPlacePlayer(3.2, 35.2, Math.PI);
      g.debugSetLife({ hunger: 20 });
      return { hunger: g.player.life.hunger };
    });
    await waitGameTime(0.1);
    await page.keyboard.press("KeyE");
    await waitGameTime(1.5);
    const afterEat = await state();
    check("E 干饭增加饱食", afterEat.life.hunger > interaction.hunger, `${interaction.hunger.toFixed(1)} → ${afterEat.life.hunger.toFixed(1)}`);
    await shot("garden-12-life.png");
  }

  // 对居民哈气“抽查精神状态”：随机结果至少有可见反馈。
  const residentBefore = await page.evaluate(() => {
    const g = window.__garden.game;
    if (g.state !== "explore") return null;
    const resident = g.residents.find((r) => r.def.id === "grandpa");
    if (!resident) return null;
    g.debugPlacePlayer(resident.pos.x, resident.pos.z + 1.75, Math.atan2(0, -1.75));
    return {
      face: g.player.face,
      hunger: g.player.life.hunger,
      mood: g.player.life.mood,
      resident: resident.def.id
    };
  });
  if (residentBefore) {
    await waitGameTime(0.08);
    await page.keyboard.press("KeyX");
    await waitGameTime(0.25);
    const residentAfter = await page.evaluate(() => {
      const g = window.__garden.game;
      const resident = g.residents.find((r) => r.def.id === "grandpa");
      return {
        action: resident?.action,
        actionUntil: resident?.actionUntil ?? 0,
        mental: resident?.mental,
        face: g.player.face,
        hunger: g.player.life.hunger,
        mood: g.player.life.mood,
        flying: Boolean(g.player.flight),
        time: g.time
      };
    });
    const reactionVisible =
      (residentAfter.action && residentAfter.action !== "none" && residentAfter.actionUntil > residentAfter.time) ||
      residentAfter.flying ||
      residentAfter.face !== residentBefore.face ||
      residentAfter.hunger !== residentBefore.hunger ||
      residentAfter.mood !== residentBefore.mood;
    check(
      "X 抽查居民精神状态有随机反馈",
      Boolean(reactionVisible),
      `action=${residentAfter.action} mental=${residentAfter.mental} flying=${residentAfter.flying}`
    );
  } else {
    check("X 抽查居民精神状态有随机反馈", false, "无法进入探索状态");
  }
  await page.evaluate(() => window.__garden.game.debugPlacePlayer(0, 34, Math.PI));
  await waitGameTime(0.1);

  // 12 个事件逐个跑一遍，确认播报和实际状态变化。
  const allEventIds = await page.evaluate(() => window.__garden.game.debugGetEventIds());
  for (const eventId of allEventIds) {
    const before = await page.evaluate(() => {
      const g = window.__garden.game;
      return {
        interactables: g.world.interactables.length,
        face: g.player.face,
        mood: g.player.life.mood,
        tempHumans: g.tempHumans.length,
        tempProps: g.tempProps.length,
        forced: g.npcs
          .filter((n) => n.forcedUntil > g.time)
          .map((n) => `${n.def.id}:${n.forcedPose}`)
          .join(","),
        actions: g.residents.map((r) => r.action).join(",")
      };
    });
    const ran = await page.evaluate((id) => window.__garden.game.debugTriggerEvent(id), eventId);
    await waitGameTime(0.06);
    const after = await page.evaluate(() => {
      const g = window.__garden.game;
      const banner = document.getElementById("event-banner");
      return {
        interactables: g.world.interactables.length,
        face: g.player.face,
        mood: g.player.life.mood,
        tempHumans: g.tempHumans.length,
        tempProps: g.tempProps.length,
        forced: g.npcs
          .filter((n) => n.forcedUntil > g.time)
          .map((n) => `${n.def.id}:${n.forcedPose}`)
          .join(","),
        actions: g.residents.map((r) => r.action).join(","),
        bannerVisible: Boolean(banner) && !banner.classList.contains("hidden"),
        title: document.getElementById("event-title")?.textContent ?? ""
      };
    });
    const changed =
      after.interactables !== before.interactables ||
      after.face !== before.face ||
      after.mood !== before.mood ||
      after.tempHumans !== before.tempHumans ||
      after.tempProps !== before.tempProps ||
      after.forced !== before.forced ||
      after.actions !== before.actions;
    check(`神人事件 ${eventId} 有播报与实际变化`, ran && after.bannerVisible && changed, `banner=${after.title}`);
  }
  await shot("garden-13-event-banner.png");

  // 让敌方 AI 真打 4 秒，确认不是摆烂木桩。
  const aiStarted = await page.evaluate(() => {
    const g = window.__garden.game;
    g.debugPlaceNearNpc("meiqiu", 2.8);
    return g.debugStartBattle("meiqiu");
  });
  if (aiStarted) {
    await page.evaluate(() => window.__garden.game.debugSetEnemyPassive(false));
    await waitGameTime(4.2);
    const aiState = await page.evaluate(() => {
      const g = window.__garden.game;
      return {
        state: g.state,
        selfHp: g.battle?.self.hp ?? g.player.hp,
        enemyMorale: g.battle?.enemy.morale ?? 0,
        enemyAction: g.battle?.enemy.action?.type ?? null
      };
    });
    check(
      "敌方 AI 会主动攒士气 / 出爪",
      aiState.selfHp < 105 || aiState.enemyMorale > 0 || aiState.enemyAction !== null,
      JSON.stringify(aiState)
    );
    await shot("garden-14-ai-fight.png");

    // 敌方重击打空玩家战意 → 战败 → 约 3 秒后重新活动。
    const defeatSetup = await page.evaluate(() => {
      const g = window.__garden.game;
      if (!g.battle) return null;
      g.debugSetFighter("self", { hp: 1 });
      g.debugSetFighter("enemy", { morale: 100 });
      const started = g.debugEnemyStartAttack();
      return { started };
    });
    if (defeatSetup?.started) {
      await waitGameTime(1.0);
      const downState = await state();
      check("战意归零后落败并进入爬起", downState.state === "down" || downState.battle?.finishing === "lose", `state=${downState.state}`);
      await shot("garden-15-down.png");
      await waitGameTime(3.05);
      const respawnState = await state();
      check("战败约 3 秒后重新活动", respawnState.state === "explore" && respawnState.battle === null && respawnState.life.hunger > 0, `state=${respawnState.state}`);
    } else {
      check("战意归零后落败并进入爬起", false, "无法触发敌方重击");
    }
  } else {
    check("敌方 AI 会主动攒士气 / 出爪", false, "无法开始 AI 测试战斗");
  }

  // 最后一击：把对面打到 0，验证胜者面子 +5。
  const winSetup = await page.evaluate(() => {
    const g = window.__garden.game;
    if (g.state !== "explore") return { started: false, face: g.player.face };
    g.debugPlaceNearNpc("zhexue", 2.8);
    const started = g.debugStartBattle("zhexue");
    if (started) {
      g.debugSetEnemyPassive(true);
      g.debugSetFighter("enemy", { hp: 1 });
    }
    return { started, face: g.player.face };
  });
  if (winSetup.started) {
    await waitGameTime(0.2);
    await page.keyboard.press("KeyF");
    await waitGameTime(1.2);
    const winState = await page.evaluate(() => {
      const g = window.__garden.game;
      const target = g.npcs.find((n) => n.def.id === "zhexue");
      return { state: g.state, battle: Boolean(g.battle), face: g.player.face, targetState: target?.state };
    });
    check(
      "最后一击获胜：面子 +5、对手倒下",
      winState.state === "explore" && !winState.battle && winState.face === winSetup.face + 5 && winState.targetState === "down",
      JSON.stringify(winState)
    );
    await shot("garden-16-win.png");
  } else {
    check("最后一击获胜：面子 +5、对手倒下", false, "无法开始胜利路径战斗");
  }

  check("无 console error / pageerror", errors.length === 0, errors.slice(0, 6).join(" | "));
} catch (error) {
  errors.push(`script: ${error instanceof Error ? error.stack ?? error.message : String(error)}`);
  await shot("garden-error.png").catch(() => undefined);
  check("自动化脚本完整执行", false, error instanceof Error ? error.message : String(error));
} finally {
  const report = {
    pageUrl: PAGE_URL,
    time: new Date().toISOString(),
    results,
    errors,
    logs
  };
  fs.writeFileSync(path.join(artifacts, "garden-smoke-report.json"), JSON.stringify(report, null, 2));
  await browser.close();
}

const failed = results.filter((result) => !result.ok);
console.log(`\n${results.length - failed.length}/${results.length} 项通过；${errors.length} 个错误。`);
if (failed.length || errors.length) process.exit(1);
