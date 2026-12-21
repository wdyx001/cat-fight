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
  console.error("未找到 Edge/Chrome，请设置 EDGE_PATH 后再运行浏览器冒烟测试。");
  process.exit(1);
}
const outDir = path.resolve("artifacts");
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: edge,
  headless: true,
  args: ["--disable-gpu", "--enable-unsafe-swiftshader", "--no-sandbox"]
});

const pageUrl = process.env.PAGE_URL || "http://127.0.0.1:2567/";

const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(`console: ${msg.text()}`);
});
page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
await page.goto(pageUrl, { waitUntil: "networkidle" });
await page.screenshot({ path: path.join(outDir, "join.png") });
await page.fill("#name-input", "浏览器猫");
await page.click("#join-btn");
await page.waitForSelector("#hud:not(.hidden)", { timeout: 15000 });
await page.waitForFunction(() => {
  const el = document.getElementById("self-name");
  return el && el.textContent && el.textContent !== "—";
}, { timeout: 15000 });
await page.waitForTimeout(800);
console.log("self:", await page.textContent("#self-name"), "state:", await page.textContent("#self-state"));
console.log("room:", await page.textContent("#room-info"));
const snapshot = await page.evaluate(() => window.__catfight?.net?.getSnapshot?.() ?? null);
console.log("snapshot players:", snapshot?.players?.map((p) => `${p.name}@${p.x},${p.y}`));
console.log("rooms:", snapshot?.room);
await page.screenshot({ path: path.join(outDir, "game.png") });
console.log("errors:", errors);
await browser.close();
