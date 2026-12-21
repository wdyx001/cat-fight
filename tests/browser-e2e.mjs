import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const edge =
  process.env.EDGE_PATH ||
  [
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe"
  ].find((p) => fs.existsSync(p));
if (!edge) {
  console.error("未找到 Edge/Chrome，请设置 EDGE_PATH 后再运行浏览器端到端测试。");
  process.exit(1);
}
const outDir = path.resolve("artifacts");
fs.mkdirSync(outDir, { recursive: true });

// 两个独立浏览器实例：避免后台 tab 的 requestAnimationFrame 被节流，导致移动不同步。
const launch = () =>
  chromium.launch({
    executablePath: edge,
    headless: true,
    args: [
      "--disable-gpu",
      "--enable-unsafe-swiftshader",
      "--no-sandbox",
      "--mute-audio",
      "--disable-background-timer-throttling",
      "--disable-backgrounding-occluded-windows",
      "--disable-renderer-backgrounding"
    ]
  });
const browserA = await launch();
const browserB = await launch();
const pageA = await browserA.newPage({ viewport: { width: 1280, height: 800 } });
const pageB = await browserB.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
for (const [label, page] of [["A", pageA], ["B", pageB]]) {
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`${label} console: ${msg.text()}`);
  });
  page.on("pageerror", (err) => errors.push(`${label} pageerror: ${err.message}`));
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function join(page, name) {
  await page.goto("http://127.0.0.1:2567/", { waitUntil: "networkidle" });
  await page.fill("#name-input", name);
  await page.click("#join-btn");
  await page.waitForSelector("#hud:not(.hidden)", { timeout: 15000 });
  await page.waitForFunction(
    () => {
      const el = document.getElementById("self-name");
      return el && el.textContent && el.textContent !== "—";
    },
    { timeout: 15000 }
  );
  await sleep(400);
}

const snap = (page) => page.evaluate(() => window.__catfight?.net?.getSnapshot?.() ?? null);
const stage = async (page) => (await snap(page))?.encounter?.stage ?? null;
const myId = (page) => page.evaluate(() => window.__catfight.net.sessionId);

async function waitForStage(page, target, timeout = 5000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    const s = await stage(page);
    if (s === target) return;
    await sleep(60);
  }
  throw new Error(`timeout waiting for stage ${target}; got ${await stage(page)}`);
}

await join(pageA, "BrowserA");
await join(pageB, "BrowserB");
const idA = await myId(pageA);
const idB = await myId(pageB);
console.log("joined", idA, idB);
await pageA.screenshot({ path: path.join(outDir, "e2e-01-explore.png") });

// A 走向 B，直到约 1.9m（保证拍击范围 2.2m 够得着）
const held = new Set();
for (let i = 0; i < 90; i++) {
  const s = await snap(pageA);
  if (!s) {
    await sleep(80);
    continue;
  }
  const self = s.players.find((p) => p.id === idA);
  const other = s.players.find((p) => p.id !== idA);
  if (!self || !other) {
    await sleep(80);
    continue;
  }
  const d = Math.hypot(other.x - self.x, other.y - self.y);
  if (d <= 1.9) break;
  const want = new Set();
  if (other.x - self.x > 0.4) want.add("d");
  else if (other.x - self.x < -0.4) want.add("a");
  if (other.y - self.y > 0.4) want.add("s");
  else if (other.y - self.y < -0.4) want.add("w");
  for (const k of held) {
    if (!want.has(k)) {
      await pageA.keyboard.up(k);
      held.delete(k);
    }
  }
  for (const k of want) {
    if (!held.has(k)) {
      await pageA.keyboard.down(k);
      held.add(k);
    }
  }
  await sleep(70);
}
for (const k of held) await pageA.keyboard.up(k);
{
  const s = await snap(pageA);
  const self = s.players.find((p) => p.id === idA);
  const other = s.players.find((p) => p.id !== idA);
  console.log("distance before interact", Math.hypot(other.x - self.x, other.y - self.y).toFixed(2));
}

// 相遇 → 确认 → 炸毛对峙
await pageA.keyboard.press("e");
await waitForStage(pageB, "encounter");
await pageB.keyboard.press("e");
await waitForStage(pageA, "puff");
console.log("stage puff reached");
await pageA.screenshot({ path: path.join(outDir, "e2e-02-puff-A.png") });
await pageB.screenshot({ path: path.join(outDir, "e2e-02-puff-B.png") });

// 双方确认开吵 → 吵架
await pageA.keyboard.press("e");
await pageB.keyboard.press("e");
await waitForStage(pageA, "quarrel");
console.log("stage quarrel reached");

// A 内个三段，B 在第三段之后立刻哈气打断
for (let i = 0; i < 3; i++) {
  await pageA.keyboard.press("j");
  if (i < 2) await sleep(140);
}
const q1 = await snap(pageA);
const selfA = q1.players.find((p) => p.id === idA);
console.log("A qi after 3 nei:", selfA?.qi, "combo:", selfA?.comboCount);
await pageB.keyboard.press("k");
await sleep(70);
await pageA.keyboard.press("j"); // 让连段撑过哈气 150ms 前摇，减少测试计时抖动
await sleep(250);
const q2 = await snap(pageA);
const selfA2 = q2.players.find((p) => p.id === idA);
const selfB2 = q2.players.find((p) => p.id === idB);
console.log("after haqi: A control", selfA2?.control?.type, "A combo", selfA2?.comboCount, "B qi", selfB2?.qi);
await pageA.screenshot({ path: path.join(outDir, "e2e-03-quarrel-choke.png") });
// 等控制结束
for (let i = 0; i < 30; i++) {
  const s = await snap(pageA);
  const a = s.players.find((p) => p.id === idA);
  if (a && !a.control) break;
  await sleep(80);
}

// 等待控制结束，然后双方确认开打
await pageA.keyboard.press("e");
await pageB.keyboard.press("e");
await waitForStage(pageA, "battle");
console.log("stage battle reached");
await sleep(150);

// 两边都瞄准对方，200ms 内同时轻拍 → 缠斗
{
  const s = await snap(pageA);
  const a = s.players.find((p) => p.id === idA);
  const b = s.players.find((p) => p.id === idB);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  await pageA.mouse.move(640 + (dx / len) * 150, 400 + (dy / len) * 150);
  await pageB.mouse.move(640 + (-dx / len) * 150, 400 + (-dy / len) * 150);
}
await sleep(100);
await Promise.all([pageA.keyboard.press("j"), pageB.keyboard.press("j")]);
await waitForStage(pageA, "grapple", 3000);
console.log("stage grapple reached");
await pageA.screenshot({ path: path.join(outDir, "e2e-04-grapple.png") });

// A 多敲，B 少敲
for (let i = 0; i < 18; i++) {
  await pageA.keyboard.press("j");
  if (i % 2 === 0) await pageB.keyboard.press("j");
  await sleep(100);
}
const mid = await snap(pageA);
console.log("grapple mid counts:", mid?.encounter?.grapple);
await sleep(1400);

const end = await snap(pageA);
console.log("after grapple: encounter", end?.encounter?.stage ?? null);
const aEnd = end.players.find((p) => p.id === idA);
const bEnd = end.players.find((p) => p.id === idB);
console.log("A", { state: aEnd?.state, hp: aEnd?.hp, control: aEnd?.control?.type, qi: aEnd?.qi });
console.log("B", { state: bEnd?.state, hp: bEnd?.hp, control: bEnd?.control?.type, qi: bEnd?.qi });
await sleep(700);
await pageA.screenshot({ path: path.join(outDir, "e2e-05-after-grapple.png") });

console.log("errors:", errors.length ? errors : "none");
await browserA.close();
await browserB.close();
