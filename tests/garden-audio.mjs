/**
 * 3D《幸福花园》v0.5 语音 / 音效验收：
 * - 三条音频总线（music / sfx / voice）与 AudioContext 就绪；
 * - 走路脚步、战斗音效计数；
 * - 居民被哈气后的短台词（resident:xxx）；
 * - 老吴（laoWu）、内个（neiGe）语音事件，BGM 切换到战斗曲；
 * - 帮助面板「🗣 语音」按钮能单独关闭 / 打开语音（不影响音效 / BGM），并写入 localStorage；
 * - 全程 0 console error / pageerror。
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
  args: ["--ignore-gpu-blocklist", "--enable-webgl", "--disable-dev-shm-usage", "--autoplay-policy=no-user-gesture-required"]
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
async function audioState() {
  return page.evaluate(() => {
    const a = window.__garden.audio;
    const s = a.debugState();
    return {
      ...s,
      label: document.getElementById("voice-btn").textContent,
      stored: window.localStorage.getItem("catfight-garden-voice-v1"),
      battle: Boolean(window.__garden.game.battle),
      state: window.__garden.game.state
    };
  });
}
async function waitGameTime(seconds, timeout = 20000) {
  const start = await page.evaluate(() => window.__garden.game.time);
  await page.waitForFunction(({ t0, duration }) => window.__garden.game.time - t0 >= duration, { t0: start, duration: seconds }, { timeout, polling: 40 });
}

try {
  await page.goto(PAGE_URL, { waitUntil: "networkidle" });
  await page.waitForFunction(() => Boolean(window.__garden));
  await page.locator("#start-btn").click();
  await page.waitForFunction(() => window.__garden.game.started === true);
  await page.evaluate(() => document.exitPointerLock?.());
  await sleep(400);
  await waitGameTime(0.3);

  // 1) 音频基础设施 + 真实猫叫录音加载（v0.6）。
  await page.waitForFunction(() => window.__garden.audio.debugState().samplesLoaded >= 21, { timeout: 12000 }).catch(() => undefined);
  const init = await audioState();
  check("音频上下文与 music / sfx / voice 三条总线就绪", init.hasContext && init.busesReady, JSON.stringify({ ctx: init.contextState, buses: init.busesReady, voice: init.speechVoice }));
  check(
    "真实猫咪录音已预载（/sounds/cats，21 段）",
    init.samplesLoaded === 21 && init.samplesFailed === 0,
    `loaded=${init.samplesLoaded} failed=${init.samplesFailed}`
  );
  const sampleUrls = await page.evaluate(async () => {
    const names = ["meow_1", "meow_2", "meow_3", "meow_4", "meow_5", "meow_6", "meow_7", "meow_8", "meow_sad", "hiss_1", "yowl_1", "yowl_2", "purr_loop", "purr_loop2", "chatter_1", "chatter_2", "chatter_3", "chatter_4", "laowu_1", "laowu_2", "laowu_3"];
    const out = [];
    for (const n of names) {
      const res = await fetch(`/sounds/cats/${n}.mp3`);
      out.push({ n, status: res.status, type: res.headers.get("content-type") });
    }
    return out;
  });
  check(
    "21 个真实猫声音频文件都能通过 HTTP 访问",
    sampleUrls.length === 21 && sampleUrls.every((x) => x.status === 200 && (x.type || "").includes("audio")),
    sampleUrls.filter((x) => x.status !== 200).map((x) => `${x.n}:${x.status}`).join(",") || "all 200"
  );

  // 2) 走路脚步。
  const beforeWalk = await audioState();
  await page.keyboard.down("KeyW");
  await waitGameTime(0.85);
  await page.keyboard.up("KeyW");
  await sleep(120);
  const afterWalk = await audioState();
  check("走路会触发脚步声（sfx 计数增加）", afterWalk.sfxCues - beforeWalk.sfxCues >= 2, `sfx ${beforeWalk.sfxCues} → ${afterWalk.sfxCues}`);

  // 3) 居民被哈气：出现居民语音 cue（resident:xxx）。
  const nearResident = await page.evaluate(() => {
    const g = window.__garden.game;
    const resident = g.residents.find((r) => r.def.id === "grandpa") ?? g.residents[0];
    const p = g.findOpenPoint(resident.pos.x + 1.6, resident.pos.z + 0.3, 1.5) ?? resident.pos.clone();
    g.debugPlacePlayer(p.x, p.z, 0);
    return { id: resident.def.id, action: resident.action };
  });
  await sleep(150);
  const beforeHiss = await audioState();
  await page.evaluate(() => {
    const g = window.__garden.game;
    g.actionDown("x");
    g.actionUp("x");
  });
  await sleep(250);
  const afterHiss = await audioState();
  check(
    "对居民哈气会播放居民短台词",
    afterHiss.voiceCues > beforeHiss.voiceCues && afterHiss.lastVoice.startsWith("resident:"),
    `${beforeHiss.lastVoice} → ${afterHiss.lastVoice}, voices ${beforeHiss.voiceCues} → ${afterHiss.voiceCues}, near=${nearResident.id}`
  );
  check(
    "哈气播放的是真实猫哈气录音（hiss_1）",
    afterHiss.sampleLog.includes("hiss_1"),
    `sampleLog=${JSON.stringify(afterHiss.sampleLog)}`
  );
  await page.screenshot({ path: path.join(artifacts, "garden-v05-voice.png") });

  // 4) 战斗：老吴 / 内个语音 + BGM 切战斗曲。
  const beforeBattle = await audioState();
  await page.evaluate(() => {
    const g = window.__garden.game;
    g.debugPlaceNearNpc("peilian", 2.8);
    g.debugStartBattle("peilian");
    g.debugSetEnemyPassive(true);
  });
  await sleep(200);
  await page.evaluate(() => document.exitPointerLock?.());
  const beforeQ = await audioState();
  await page.evaluate(() => {
    const g = window.__garden.game;
    g.actionDown("q");
    g.actionUp("q");
  });
  await sleep(180);
  const afterQ = await audioState();
  const battleCatSamples = afterQ.sampleLog.slice(beforeBattle.sampleLog.length);
  check(
    "老吴（Q）直接播放真实猫嚎录音（laowu_*，约 240–370Hz 长嚎）而不是人声，并切到战斗 BGM",
    afterQ.battle &&
      afterQ.musicMode === "battle" &&
      afterQ.lastVoice === beforeQ.lastVoice &&
      afterQ.voiceCues === beforeQ.voiceCues &&
      afterQ.shapedCues === beforeQ.shapedCues &&
      battleCatSamples.some((n) => n.startsWith("laowu_")),
    `music=${afterQ.musicMode} lastVoice=${afterQ.lastVoice} shaped ${beforeQ.shapedCues}→${afterQ.shapedCues} new samples=${JSON.stringify(battleCatSamples)}`
  );
  await waitGameTime(0.65);
  const beforeC = await audioState();
  await page.evaluate(() => {
    const g = window.__garden.game;
    g.actionDown("c");
    g.actionUp("c");
  });
  await sleep(220);
  const afterC = await audioState();
  const chatSamples = afterC.sampleLog.slice(beforeC.sampleLog.length);
  check(
    "内个（C）是 5 声降速真实短猫叫（约 290Hz，nei→ge，每声 0.29s）而不是人声",
    afterC.lastVoice === beforeC.lastVoice &&
      afterC.voiceCues === beforeC.voiceCues &&
      afterC.shapedCues === beforeC.shapedCues + 5 &&
      chatSamples.filter((n) => /^meow_/.test(n)).length >= 5,
    `lastVoice=${afterC.lastVoice} shaped ${beforeC.shapedCues}→${afterC.shapedCues} new samples=${JSON.stringify(chatSamples)}`
  );
  await waitGameTime(1.15);

  // 5) 帮助面板单独关闭语音（战斗中按 H 打开说明，H 键在战斗里也生效）。
  await page.evaluate(() => document.exitPointerLock?.());
  await sleep(120);
  await page.keyboard.press("KeyH");
  await page.waitForTimeout(200);
  await page.locator("#voice-btn").click();
  await sleep(120);
  const off = await audioState();
  check("帮助面板可单独关闭语音并记住选择", off.voiceEnabled === false && off.label.includes("关") && off.stored === "off", JSON.stringify({ enabled: off.voiceEnabled, label: off.label, stored: off.stored }));
  await page.locator("#help-close").click();
  await sleep(150);
  await page.evaluate(() => document.exitPointerLock?.());

  // 关闭语音后：居民人声被跳过（voiceSkipped +1），但「老吴」是猫叫所以仍然会响。
  const beforeMutedQ = await audioState();
  await page.evaluate(() => {
    const g = window.__garden.game;
    g.actionDown("q");
    g.actionUp("q");
  });
  await sleep(200);
  const afterMutedQ = await audioState();
  const catWhileVoiceOff = afterMutedQ.sampleLog.slice(beforeMutedQ.sampleLog.length);
  check(
    "关闭语音后老吴（猫叫）仍会响",
    afterMutedQ.voiceEnabled === false && catWhileVoiceOff.some((n) => /^(laowu_|meow_|yowl_)/.test(n)) && afterMutedQ.battle === true,
    JSON.stringify({ newSamples: catWhileVoiceOff, battle: afterMutedQ.battle })
  );
  const beforeSkip = await audioState();
  await page.evaluate(() => {
    window.__garden.audio.residentVoice("laugh");
  });
  await sleep(120);
  const afterSkip = await audioState();
  check(
    "关闭语音后居民人声被跳过",
    afterSkip.voiceSkipped === beforeSkip.voiceSkipped + 1 && afterSkip.lastVoice === beforeSkip.lastVoice && afterSkip.voiceCues === beforeSkip.voiceCues,
    JSON.stringify({ skipped: `${beforeSkip.voiceSkipped}→${afterSkip.voiceSkipped}`, lastVoice: afterSkip.lastVoice })
  );
  await waitGameTime(0.65);

  // 6) 再打开语音。
  await page.evaluate(() => document.exitPointerLock?.());
  await page.keyboard.press("KeyH");
  await page.waitForTimeout(200);
  await page.locator("#voice-btn").click();
  await sleep(120);
  const on = await audioState();
  check("语音可以重新打开", on.voiceEnabled === true && on.label.includes("开") && on.stored === "on", JSON.stringify({ enabled: on.voiceEnabled, label: on.label, stored: on.stored }));
  await page.locator("#help-close").click();

  check("无 console error / pageerror", errors.length === 0, errors.slice(0, 6).join(" | "));
} catch (error) {
  errors.push(`script: ${error instanceof Error ? error.stack ?? error.message : String(error)}`);
  check("语音验收脚本完整执行", false, error instanceof Error ? error.message : String(error));
} finally {
  fs.writeFileSync(
    path.join(artifacts, "garden-audio-report.json"),
    JSON.stringify({ pageUrl: PAGE_URL, time: new Date().toISOString(), results, errors }, null, 2)
  );
  await browser.close();
}

const failed = results.filter((result) => !result.ok);
console.log(`\n${results.length - failed.length}/${results.length} 项通过；${errors.length} 个错误。`);
if (failed.length || errors.length) process.exit(1);
