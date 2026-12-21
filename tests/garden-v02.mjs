/**
 * 3D《幸福花园》v0.2 新增能力验收：
 * - NPC 猫需求（饿了会自己去饭盆干饭）；
 * - NPC 对 NPC 猫猫斗（对视 → 互拍 → 一方被拍趴）；
 * - 战斗演出 VFX（暴击/飘字）、顿帧、伤害飘字；
 * - 战绩 / 称号面板、面子持久化（刷新页面后仍在）、重开猫生；
 * - 第一人称爪子；帮助面板里的快捷按钮。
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
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const page = await context.newPage();
const errors = [];
page.on("console", (message) => {
  if (message.type() === "error") errors.push(`console.error: ${message.text()}`);
});
page.on("pageerror", (error) => {
  errors.push(`pageerror: ${error.message}`);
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
async function waitGameTime(seconds, timeout = 30000) {
  const start = await page.evaluate(() => window.__garden.game.time);
  await page.waitForFunction(
    ({ t0, duration }) => window.__garden.game.time - t0 >= duration,
    { t0: start, duration: seconds },
    { timeout, polling: 50 }
  );
}
async function startGame() {
  await page.waitForFunction(() => Boolean(window.__garden));
  await page.locator("#start-btn").click();
  await page.waitForFunction(() => window.__garden?.game?.started === true);
  await waitGameTime(0.3);
}

try {
  await page.goto(PAGE_URL, { waitUntil: "networkidle" });
  await page.waitForFunction(() => Boolean(window.__garden));
  await startGame();

  // 1) 第一人称爪子。
  await page.keyboard.press("KeyV");
  await waitGameTime(0.25);
  await shot("garden-v02-first-person.png");
  const fp = await page.evaluate(() => {
    const cam = window.__garden.camera;
    const paws = cam.children.find((c) => c.isGroup);
    return { firstPerson: window.__garden.game.firstPerson, hasPaws: Boolean(paws), pawsVisible: Boolean(paws?.visible) };
  });
  check("第一人称显示爪子模型", fp.firstPerson && fp.hasPaws && fp.pawsVisible, JSON.stringify(fp));
  await page.keyboard.press("KeyV");
  await waitGameTime(0.15);

  // 2) 帮助面板：战绩与称号（先释放鼠标指针锁，桌面端锁定鼠标时 HUD 按钮不可点）。
  await page.evaluate(() => document.exitPointerLock?.());
  await page.waitForTimeout(120);
  await page.locator("#help-btn").click();
  await page.waitForTimeout(150);
  const career = await page.evaluate(() => ({
    visible: !document.getElementById("help-overlay").classList.contains("hidden"),
    stats: document.querySelectorAll("#career-stats .career-stat").length,
    titles: document.querySelectorAll("#career-titles .title-chip").length,
    unlocked: document.querySelectorAll("#career-titles .title-chip.on").length,
    hasEventBtn: Boolean(document.getElementById("help-event-btn")),
    hasResetBtn: Boolean(document.getElementById("help-reset-btn"))
  }));
  check("帮助面板显示战绩与称号墙", career.visible && career.stats >= 10 && career.titles >= 12 && career.unlocked >= 1, JSON.stringify(career));
  await shot("garden-v02-career.png");
  await page.locator("#help-close").click();

  // 3) NPC 需求：饿了会自己走到饭盆干饭。
  const hungerTest = await page.evaluate(() => {
    const g = window.__garden.game;
    const npc = g.npcs.find((n) => n.def.id === "peilian");
    npc.needs.hunger = 10;
    npc.pos.set(4.2, 0, 34.4);
    npc.target = null;
    npc.wanderPause = 0;
    g.debugPlacePlayer(0, 33, Math.PI);
    return { hunger: npc.needs.hunger, state: npc.state };
  });
  await page.waitForFunction(
    () => {
      const npc = window.__garden.game.npcs.find((n) => n.def.id === "peilian");
      return npc.goal === "eat" && npc.goalTimer > 0;
    },
    null,
    { timeout: 16000, polling: 100 }
  );
  await waitGameTime(0.5);
  await shot("garden-v02-npc-eat.png");
  const eating = await page.evaluate(() => {
    const npc = window.__garden.game.npcs.find((n) => n.def.id === "peilian");
    return { goal: npc.goal, timer: npc.goalTimer, pose: npc.model.currentPose, hunger: npc.needs.hunger, emote: npc.emote };
  });
  check("NPC 饿了会自己去干饭", eating.goal === "eat" && eating.timer > 0 && eating.pose === "eat", JSON.stringify(eating));
  await page.waitForFunction(
    () => {
      const npc = window.__garden.game.npcs.find((n) => n.def.id === "peilian");
      return npc.goal === null;
    },
    null,
    { timeout: 16000, polling: 100 }
  );
  const fed = await page.evaluate(() => {
    const npc = window.__garden.game.npcs.find((n) => n.def.id === "peilian");
    return { hunger: npc.needs.hunger, goal: npc.goal };
  });
  check("NPC 干完饭需求恢复", fed.goal === null && fed.hunger > 70, JSON.stringify(fed));

  // 4) NPC 对 NPC 猫猫斗。
  const duelStart = await page.evaluate(() => {
    const g = window.__garden.game;
    g.debugPlacePlayer(32.5, 27.6, Math.PI);
    const before = { ...g.stats };
    const started = g.debugStartNpcDuel("ahuang", "zhexue");
    return { started, before, duels: g.duels.length };
  });
  await waitGameTime(1.15);
  const duelFight = await page.evaluate(() => {
    const g = window.__garden.game;
    const d = g.duels[0];
    return d ? { phase: d.phase, hpA: d.hpA, hpB: d.hpB, watched: d.watched, duels: g.duels.length } : null;
  });
  check("两只 NPC 猫 1 秒对视后开打", duelStart.started && duelFight?.phase === "fight", JSON.stringify(duelFight));
  await page.waitForFunction(
    () => {
      const g = window.__garden.game;
      return g.duels.length === 0 && g.npcs.filter((n) => n.state === "down").length >= 1;
    },
    null,
    { timeout: 25000, polling: 100 }
  );
  await page.waitForTimeout(150);
  await shot("garden-v02-npc-duel.png");
  const duelEnd = await page.evaluate(() => {
    const g = window.__garden.game;
    return {
      down: g.npcs.filter((n) => n.state === "down").map((n) => n.def.id),
      watched: g.stats.duelsWatched,
      duels: g.duels.length
    };
  });
  check("NPC 猫猫斗分出胜负并计入围观战绩", duelEnd.duels === 0 && duelEnd.down.length >= 1 && duelEnd.watched === duelStart.before.duelsWatched + 1, JSON.stringify(duelEnd));

  // 5) 战斗演出：暴击飘字 + 顿帧。
  await page.evaluate(() => {
    const g = window.__garden.game;
    g.debugPlaceNearNpc("louzhang", 2.8);
    g.debugStartBattle("louzhang");
    g.debugSetEnemyPassive(true);
    g.debugSetFighter("self", { morale: 100 });
  });
  await waitGameTime(0.12);
  await page.keyboard.press("KeyF");
  await page.waitForFunction(
    () => {
      const g = window.__garden.game;
      return Boolean(g.battle && g.battle.enemy.hp < 105);
    },
    null,
    { timeout: 4000, polling: 15 }
  );
  const vfxState = await page.evaluate(() => {
    const g = window.__garden.game;
    return {
      floats: g.vfx.floats.length,
      particles: g.vfx.particles.length,
      slashes: g.vfx.slashes.length,
      hitStop: g.hitStop,
      camPunch: g.camPunch,
      enemyHp: g.battle?.enemy.hp
    };
  });
  await shot("garden-v02-crit-vfx.png");
  check(
    "暴击命中触发飘字 / 粒子 / 爪痕 / 顿帧",
    vfxState.floats > 0 && vfxState.particles > 0 && vfxState.slashes > 0 && (vfxState.hitStop > 0 || vfxState.camPunch > 0.6) && vfxState.enemyHp < 105,
    JSON.stringify(vfxState)
  );
  await waitGameTime(0.5);

  // 6) 斗嘴飘字（老吴）。
  await page.evaluate(() => window.__garden.game.debugSetEnemyPassive(true));
  await page.keyboard.press("KeyQ");
  await page.waitForTimeout(120);
  const castFloat = await page.evaluate(() => ({
    floats: window.__garden.game.vfx.floats.length,
    action: window.__garden.game.battle?.self.action?.type ?? null
  }));
  await waitGameTime(0.55);
  const castDone = await page.evaluate(() => ({ morale: window.__garden.game.battle?.self.morale ?? 0 }));
  check("老吴读条有叫骂飘字与士气反馈", castFloat.floats > 0 && castFloat.action === "q" && castDone.morale >= 7, JSON.stringify({ ...castFloat, ...castDone }));

  // 7) 面子 / 战绩持久化：刷新后仍在。
  const saved = await page.evaluate(() => {
    const g = window.__garden.game;
    g.debugAddFace(10);
    return { face: g.player.face, stored: JSON.parse(window.localStorage.getItem("catfight-garden-profile-v1") || "null") };
  });
  check("面子变化写入本地存档", saved.stored && saved.stored.face === saved.face, JSON.stringify({ face: saved.face }));
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForFunction(() => Boolean(window.__garden));
  await page.waitForTimeout(300);
  const startProfile = await page.evaluate(() => {
    const el = document.getElementById("start-profile");
    return { hidden: el.classList.contains("hidden"), text: el.textContent.trim() };
  });
  await shot("garden-v02-start-profile.png");
  check("开始界面显示上次战绩条", !startProfile.hidden && startProfile.text.includes("上次战绩"), startProfile.text);
  await startGame();
  const restored = await page.evaluate(() => {
    const g = window.__garden.game;
    return { face: g.player.face, duelsWatched: g.stats.duelsWatched, bestFace: g.stats.bestFace };
  });
  check("刷新页面后恢复面子与战绩", restored.face === saved.face && restored.duelsWatched >= 1, JSON.stringify(restored));

  // 8) 重开猫生。
  await page.evaluate(() => window.__garden.game.resetProfile());
  const reset = await page.evaluate(() => {
    const g = window.__garden.game;
    return { face: g.player.face, stored: JSON.parse(window.localStorage.getItem("catfight-garden-profile-v1") || "null") };
  });
  check("重开猫生清空面子与战绩", reset.face === 20 && reset.stored?.face === 20 && reset.stored?.stats?.wins === 0, JSON.stringify({ face: reset.face }));

  check("无 console error / pageerror", errors.length === 0, errors.slice(0, 6).join(" | "));
} catch (error) {
  errors.push(`script: ${error instanceof Error ? error.stack ?? error.message : String(error)}`);
  await shot("garden-v02-error.png").catch(() => undefined);
  check("v0.2 验收脚本完整执行", false, error instanceof Error ? error.message : String(error));
} finally {
  const report = { pageUrl: PAGE_URL, time: new Date().toISOString(), results, errors };
  fs.writeFileSync(path.join(artifacts, "garden-v02-report.json"), JSON.stringify(report, null, 2));
  await browser.close();
}

const failed = results.filter((result) => !result.ok);
console.log(`\n${results.length - failed.length}/${results.length} 项通过；${errors.length} 个错误。`);
if (failed.length || errors.length) process.exit(1);
