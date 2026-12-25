/**
 * 3D《幸福花园》手机横屏快速验收：
 * - 只有横屏：390×844 竖屏时自动把舞台旋转成横屏（不再有竖屏界面）；转横屏后恢复原生布局；
 * - 844×390 横屏触屏视口下开始界面不横向溢出；
 * - 触屏摇杆真的能推动猫；
 * - 战斗 HUD 能显示，屏幕上的 Q 按钮能增加士气。
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const PAGE_URL = process.env.GARDEN_URL ?? "http://127.0.0.1:5173/garden.html";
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
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true
});
const page = await context.newPage();
const errors = [];
const results = [];
page.on("console", (message) => {
  if (message.type() === "error") errors.push(`console.error: ${message.text()}`);
});
page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));

function check(name, ok, detail = "") {
  results.push({ name, ok: Boolean(ok), detail });
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
}
async function shot(name) {
  await page.screenshot({ path: path.join(artifacts, name) });
}
async function waitGameTime(seconds, timeout = 20000) {
  const start = await page.evaluate(() => window.__garden.game.time);
  await page.waitForFunction(
    ({ t0, duration }) => window.__garden.game.time - t0 >= duration,
    { t0: start, duration: seconds },
    { timeout, polling: 50 }
  );
}

try {
  await page.goto(PAGE_URL, { waitUntil: "networkidle" });
  await page.waitForFunction(() => Boolean(window.__garden));
  await page.waitForTimeout(400);
  await shot("garden-mobile-01-start-portrait.png");

  const portrait = await page.evaluate(() => {
    const app = document.getElementById("app");
    const rect = app.getBoundingClientRect();
    return {
      coarse: window.matchMedia("(pointer: coarse)").matches,
      forced: document.documentElement.classList.contains("force-landscape"),
      gateExists: Boolean(document.getElementById("rotate-gate")),
      appTransform: getComputedStyle(app).transform,
      aspect: window.__garden?.camera?.aspect ?? 0,
      fills: Math.abs(rect.width - window.innerWidth) <= 1 && Math.abs(rect.height - window.innerHeight) <= 1
    };
  });
  check(
    "手机竖屏时自动旋转成横屏舞台（无竖屏界面）",
    portrait.coarse && portrait.forced && !portrait.gateExists && portrait.appTransform !== "none" && portrait.aspect > 1.5,
    JSON.stringify(portrait)
  );
  check("横屏舞台铺满竖屏视口", portrait.fills, JSON.stringify({ fills: portrait.fills }));

  await page.setViewportSize({ width: 844, height: 390 });
  await page.waitForTimeout(300);
  const rotated = await page.evaluate(() => ({
    forced: document.documentElement.classList.contains("force-landscape"),
    appTransform: getComputedStyle(document.getElementById("app")).transform,
    aspect: window.__garden?.camera?.aspect ?? 0
  }));
  check("手机转横屏后恢复原生横屏布局", !rotated.forced && rotated.appTransform === "none" && rotated.aspect > 1.5, JSON.stringify(rotated));
  await shot("garden-mobile-01-start.png");

  const metrics = await page.evaluate(() => ({
    coarse: window.matchMedia("(pointer: coarse)").matches,
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    touchUiVisible: getComputedStyle(document.getElementById("touch-ui")).display !== "none"
  }));
  check("手机视口识别为触屏", metrics.coarse, JSON.stringify(metrics));
  check("开始界面无横向溢出", metrics.scrollWidth <= metrics.innerWidth + 1, `${metrics.scrollWidth}/${metrics.innerWidth}`);

  await page.locator("#start-btn").tap();
  await page.waitForFunction(() => window.__garden?.game?.started === true);
  await waitGameTime(0.35);
  await shot("garden-mobile-02-explore.png");
  check("触屏 UI 出现", await page.locator("#touch-ui").isVisible());
  check("生命面板与功能键可见", (await page.locator("#life-panel").isVisible()) && (await page.locator("#hotkeys").isVisible()));

  // 小屏菜单：☰ 菜单里能打开视角 / 音效 / 事件 / 说明。
  check("小屏 ☰ 菜单按钮可见", await page.locator("#mobile-menu-btn").isVisible());
  const centerOf = async (selector) => {
    return page.evaluate((sel) => {
      const rect = document.querySelector(sel).getBoundingClientRect();
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }, selector);
  };
  const menuPoint = await centerOf("#mobile-menu-btn");
  await page.touchscreen.tap(menuPoint.x, menuPoint.y);
  await page.waitForTimeout(150);
  const menu = await page.evaluate(() => {
    const el = document.getElementById("mobile-menu");
    return { visible: !el.classList.contains("hidden"), buttons: el.querySelectorAll("button").length };
  });
  check("小屏菜单展开 4 个功能键", menu.visible && menu.buttons === 4, JSON.stringify(menu));
  await shot("garden-mobile-02b-menu.png");
  const helpPoint = await centerOf('#mobile-menu [data-mobile-action="help"]');
  await page.touchscreen.tap(helpPoint.x, helpPoint.y);
  await page.waitForTimeout(200);
  check("小屏菜单能打开说明 / 战绩", await page.locator("#help-overlay").isVisible());
  const closePoint = await centerOf("#help-close");
  await page.touchscreen.tap(closePoint.x, closePoint.y);
  await page.waitForTimeout(150);
  check("说明面板可关闭", !(await page.locator("#help-overlay").isVisible()));

  // 摇杆向上推 → 玩家应向北移动。
  const startPos = await page.evaluate(() => {
    const g = window.__garden.game;
    const stick = document.getElementById("touch-stick");
    const rect = stick.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    stick.dispatchEvent(
      new PointerEvent("pointerdown", {
        bubbles: true,
        pointerId: 41,
        pointerType: "touch",
        clientX: cx,
        clientY: cy
      })
    );
    stick.dispatchEvent(
      new PointerEvent("pointermove", {
        bubbles: true,
        pointerId: 41,
        pointerType: "touch",
        clientX: cx,
        clientY: cy - 48
      })
    );
    return { x: g.player.pos.x, z: g.player.pos.z };
  });
  await waitGameTime(0.55);
  const moved = await page.evaluate(() => {
    const g = window.__garden.game;
    const stick = document.getElementById("touch-stick");
    stick.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, pointerId: 41, pointerType: "touch" }));
    return { x: g.player.pos.x, z: g.player.pos.z };
  });
  check(
    "触屏摇杆推动猫移动",
    Math.hypot(moved.x - startPos.x, moved.z - startPos.z) > 0.2,
    `${startPos.x.toFixed(2)},${startPos.z.toFixed(2)} → ${moved.x.toFixed(2)},${moved.z.toFixed(2)}`
  );

  // 进入战斗，点屏幕上的 Q。
  await page.evaluate(() => {
    const g = window.__garden.game;
    g.debugPlaceNearNpc("peilian", 2.8);
    g.debugStartBattle("peilian");
    g.debugSetEnemyPassive(true);
  });
  await waitGameTime(0.2);
  await shot("garden-mobile-03-battle.png");
  check("手机战斗 HUD 显示", await page.locator("#battle-hud").isVisible());
  const cards = await page.evaluate(() => {
    const rect = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { left: Math.round(r.left), right: Math.round(r.right), top: Math.round(r.top), bottom: Math.round(r.bottom) };
    };
    return {
      self: rect("#battle-hud .fighter-card.self"),
      enemy: rect("#battle-hud .fighter-card.enemy"),
      width: window.innerWidth,
      height: window.innerHeight
    };
  });
  const inside = (r) => r && r.left >= -1 && r.top >= -1 && r.right <= cards.width + 1 && r.bottom <= cards.height + 1;
  check("手机战斗双方状态栏完整可见", inside(cards.self) && inside(cards.enemy), JSON.stringify(cards));
  const qPoint = await page.evaluate(() => {
    const button = document.querySelector('.key[data-action="q"]');
    const rect = button.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  });
  await page.touchscreen.tap(qPoint.x, qPoint.y);
  await waitGameTime(0.52);
  const morale = await page.evaluate(() => window.__garden.game.battle?.self.morale ?? -1);
  check("屏幕 Q 按钮可用", morale === 7, `morale=${morale}`);
  await shot("garden-mobile-04-battle-q.png");

  // 手机横屏：HUD 压扁后仍不横向溢出，战斗 HUD 与功能键可见。
  const landscape = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    width: window.innerWidth,
    height: window.innerHeight,
    battleHud: getComputedStyle(document.getElementById("battle-hud")).display !== "none",
    hotkeys: getComputedStyle(document.getElementById("hotkeys")).display !== "none"
  }));
  check("手机横屏无横向溢出且战斗 UI 可见", landscape.overflow <= 1 && landscape.battleHud && landscape.hotkeys, JSON.stringify(landscape));
  await shot("garden-mobile-05-landscape.png");

  // 竖屏时重新出现横屏引导。
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  check(
    "再次竖屏时重新进入强制横屏舞台",
    await page.evaluate(
      () =>
        document.documentElement.classList.contains("force-landscape") &&
        getComputedStyle(document.getElementById("app")).transform !== "none"
    )
  );
  await shot("garden-mobile-06-portrait-gate.png");

  check("无 console error / pageerror", errors.length === 0, errors.slice(0, 4).join(" | "));
} catch (error) {
  errors.push(`script: ${error instanceof Error ? error.message : String(error)}`);
  await shot("garden-mobile-error.png").catch(() => undefined);
  check("手机验收脚本完整执行", false, error instanceof Error ? error.message : String(error));
} finally {
  const report = {
    pageUrl: PAGE_URL,
    time: new Date().toISOString(),
    viewport: "844x390 横屏（含 390x844 竖屏引导）",
    results,
    errors
  };
  fs.writeFileSync(path.join(artifacts, "garden-mobile-report.json"), JSON.stringify(report, null, 2));
  await browser.close();
}

const failed = results.filter((result) => !result.ok);
console.log(`\n${results.length - failed.length}/${results.length} 项通过；${errors.length} 个错误。`);
if (failed.length || errors.length) process.exit(1);
