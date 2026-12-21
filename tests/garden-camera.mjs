/**
 * 3D《幸福花园》v0.4 视角可转动验收：
 * - 未锁定鼠标时：鼠标左键 / 右键按住拖动都能转视角，松手不会误触发指针锁；
 * - 触屏拖拽也能转视角；
 * - 战斗中拖动可以环绕镜头，且手动转动后一段时间内不被自动回正抢走；
 * - R 键镜头回正；V 第一人称仍可俯仰 / 水平转动。
 *
 * 默认打开 http://127.0.0.1:2567/garden.html（也可用 GARDEN_URL 指定）。
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const PAGE_URL = process.env.GARDEN_URL ?? "http://127.0.0.1:2567/garden.html";
const EDGE_CANDIDATES = [
  process.env.EDGE_PATH,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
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
page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));

const results = [];
function check(name, ok, detail = "") {
  results.push({ name, ok: Boolean(ok), detail });
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
}
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function waitGameTime(seconds, timeout = 20000) {
  const start = await page.evaluate(() => window.__garden.game.time);
  await page.waitForFunction(({ t0, duration }) => window.__garden.game.time - t0 >= duration, { t0: start, duration: seconds }, { timeout, polling: 40 });
}
async function cam() {
  return page.evaluate(() => {
    const g = window.__garden.game;
    const camera = window.__garden.camera;
    return {
      yaw: g.cameraYaw,
      pitch: g.cameraPitch,
      state: g.state,
      firstPerson: g.firstPerson,
      locked: document.pointerLockElement === document.getElementById("game-canvas"),
      camX: camera.position.x,
      camZ: camera.position.z,
      enemyYaw: g.battle ? Math.atan2(g.battle.npc.pos.x - g.player.pos.x, g.battle.npc.pos.z - g.player.pos.z) : null
    };
  });
}
const diffAngle = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

try {
  await page.goto(PAGE_URL, { waitUntil: "networkidle" });
  await page.waitForFunction(() => Boolean(window.__garden));
  await page.locator("#start-btn").click();
  await page.waitForFunction(() => window.__garden.game.started === true);
  await page.evaluate(() => document.exitPointerLock?.());
  await sleep(200);
  // 等开场镜头稳定
  await waitGameTime(2.6);

  // 1) 鼠标左键拖动转视角（不锁定）。
  const before = await cam();
  await page.mouse.move(720, 470);
  await page.mouse.down({ button: "left" });
  await page.mouse.move(980, 520, { steps: 8 });
  await page.mouse.up({ button: "left" });
  await sleep(120);
  const afterDrag = await cam();
  check(
    "鼠标左键拖动转视角（未锁定指针）",
    Math.abs(diffAngle(afterDrag.yaw, before.yaw)) > 0.3 && Math.abs(afterDrag.pitch - before.pitch) > 0.03 && afterDrag.locked === false,
    `yaw ${before.yaw.toFixed(2)}→${afterDrag.yaw.toFixed(2)}, pitch ${before.pitch.toFixed(2)}→${afterDrag.pitch.toFixed(2)}, locked=${afterDrag.locked}`
  );
  await page.screenshot({ path: path.join(artifacts, "garden-v04-rotated.png") });

  // 2) 鼠标右键拖动也能转。
  const beforeRight = await cam();
  await page.mouse.move(720, 470);
  await page.mouse.down({ button: "right" });
  await page.mouse.move(520, 470, { steps: 6 });
  await page.mouse.up({ button: "right" });
  await sleep(100);
  const afterRight = await cam();
  check("鼠标右键拖动也能转视角", Math.abs(diffAngle(afterRight.yaw, beforeRight.yaw)) > 0.3, `yaw ${beforeRight.yaw.toFixed(2)}→${afterRight.yaw.toFixed(2)}`);

  // 3) 触屏拖拽转视角（合成 PointerEvent，不依赖真实触屏）。
  const beforeTouch = await cam();
  await page.evaluate(() => {
    const canvas = document.getElementById("game-canvas");
    const mk = (type, x, y) =>
      new PointerEvent(type, { bubbles: true, pointerId: 77, pointerType: "touch", clientX: x, clientY: y, isPrimary: true });
    canvas.dispatchEvent(mk("pointerdown", 700, 450));
    canvas.dispatchEvent(mk("pointermove", 840, 470));
    canvas.dispatchEvent(mk("pointermove", 960, 490));
    canvas.dispatchEvent(mk("pointerup", 960, 490));
  });
  await sleep(100);
  const afterTouch = await cam();
  check("触屏拖拽转视角", Math.abs(diffAngle(afterTouch.yaw, beforeTouch.yaw)) > 0.3, `yaw ${beforeTouch.yaw.toFixed(2)}→${afterTouch.yaw.toFixed(2)}`);

  // 4) R 镜头回正（探索转回猫背后）。
  await page.keyboard.press("KeyR");
  await sleep(120);
  const afterReset = await page.evaluate(() => {
    const g = window.__garden.game;
    return { yaw: g.cameraYaw, heading: g.player.heading, pitch: g.cameraPitch };
  });
  check("R 键镜头回正", Math.abs(diffAngle(afterReset.yaw, afterReset.heading)) < 0.06 && Math.abs(afterReset.pitch - 0.28) < 0.02, JSON.stringify(afterReset));

  // 5) 第一人称：拖动仍可水平 / 俯仰转动。
  await page.keyboard.press("KeyV");
  await waitGameTime(0.15);
  const beforeFp = await cam();
  await page.mouse.move(720, 470);
  await page.mouse.down({ button: "left" });
  await page.mouse.move(860, 400, { steps: 6 });
  await page.mouse.up({ button: "left" });
  await sleep(100);
  const afterFp = await cam();
  check(
    "第一人称拖动转视角",
    afterFp.firstPerson && Math.abs(diffAngle(afterFp.yaw, beforeFp.yaw)) > 0.2 && Math.abs(afterFp.pitch - beforeFp.pitch) > 0.05,
    `yaw ${beforeFp.yaw.toFixed(2)}→${afterFp.yaw.toFixed(2)}, pitch ${beforeFp.pitch.toFixed(2)}→${afterFp.pitch.toFixed(2)}`
  );
  await page.keyboard.press("KeyV");
  await waitGameTime(0.15);

  // 6) 战斗中拖动环绕镜头，1.6 秒内不被自动回正抢走，之后慢慢转回正对对手。
  await page.evaluate(() => {
    const g = window.__garden.game;
    g.debugPlaceNearNpc("peilian", 2.8);
    g.debugStartBattle("peilian");
    g.debugSetEnemyPassive(true);
  });
  await waitGameTime(0.3);
  await page.evaluate(() => document.exitPointerLock?.());
  await sleep(150);
  await page.mouse.move(720, 470);
  await page.mouse.down({ button: "left" });
  await page.mouse.move(1020, 470, { steps: 10 });
  await page.mouse.up({ button: "left" });
  await sleep(100);
  const battleTurned = await cam();
  const turnedAway = Math.abs(diffAngle(battleTurned.yaw, battleTurned.enemyYaw));
  await waitGameTime(0.5);
  const battleHeld = await cam();
  await page.screenshot({ path: path.join(artifacts, "garden-v04-battle-orbit.png") });
  check(
    "战斗中拖动环绕镜头且不被立刻抢回",
    battleTurned.state === "battle" && Math.abs(diffAngle(battleTurned.yaw, battleHeld.yaw)) < 0.08 && turnedAway > 0.4,
    `enemyYaw=${battleTurned.enemyYaw?.toFixed(2)}, yaw=${battleTurned.yaw.toFixed(2)}→${battleHeld.yaw.toFixed(2)}`
  );
  await waitGameTime(2.6);
  const battleRecentered = await cam();
  const offAfter = Math.abs(diffAngle(battleRecentered.yaw, battleRecentered.enemyYaw));
  check("手动转动 1.6 秒后镜头慢慢转回正对对手", offAfter < turnedAway * 0.65, `offset ${turnedAway.toFixed(2)} → ${offAfter.toFixed(2)}`);

  // 7) 战斗中 R 立刻回正。
  await page.mouse.move(720, 470);
  await page.mouse.down({ button: "left" });
  await page.mouse.move(900, 470, { steps: 6 });
  await page.mouse.up({ button: "left" });
  await sleep(80);
  await page.keyboard.press("KeyR");
  await sleep(120);
  const battleReset = await cam();
  check("战斗中 R 键立即回正对对手", Math.abs(diffAngle(battleReset.yaw, battleReset.enemyYaw)) < 0.06, `yaw=${battleReset.yaw.toFixed(2)} enemyYaw=${battleReset.enemyYaw?.toFixed(2)}`);

  check("无 console error / pageerror", errors.length === 0, errors.slice(0, 5).join(" | "));
} catch (error) {
  errors.push(`script: ${error instanceof Error ? error.stack ?? error.message : String(error)}`);
  check("视角验收脚本完整执行", false, error instanceof Error ? error.message : String(error));
} finally {
  fs.writeFileSync(
    path.join(artifacts, "garden-camera-report.json"),
    JSON.stringify({ pageUrl: PAGE_URL, time: new Date().toISOString(), results, errors }, null, 2)
  );
  await browser.close();
}

const failed = results.filter((result) => !result.ok);
console.log(`\n${results.length - failed.length}/${results.length} 项通过；${errors.length} 个错误。`);
if (failed.length || errors.length) process.exit(1);
