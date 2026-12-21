/**
 * 《幸福花园》v0.5 声音系统（零外部素材，全部原创程序化占位）：
 * - 三条总线：music（BGM + 环境音）、sfx（音效 / 猫叫 / 老吴 / 内个）、voice（居民台词 / 广播等人声）；
 * - 猫叫、Q「老吴」、C「内个」全部使用 /sounds/cats 下的**真实猫咪录音**（v0.6 起）：
 *   「老吴」= 拉长高亢的嗷呜，「内个」= 真实猫叫裁成的短促音节连播；录音不可用时才退回共振峰合成；
 * - 猫叫改为「声门波 + 3 个共振峰」的合成猫嗓（短喵 / 长喵 / 生气 / 委屈 / 开心 / 小猫 / 呼噜 / 低吼 / 哈气），
 *   不再只是两声正弦滑音；
 * - 老吴 / 内个 / 居民台词优先用浏览器中文语音（自动挑男声 / 女声、调语速音高），
 *   同时叠一层共振峰合成当“猫味和声”；没有中文语音时（例如部分内嵌浏览器）也能用共振峰念出节奏；
 * - 小区广播有先「叮咚」再播报的 PA 效果，并把 BGM 自动压低（ducking）；
 * - 语音可单独开关（帮助面板「🗣 语音」按钮），不再和音效 / 音乐绑在一起；
 * - 新增：走路脚步声、受击 / KO 猫嚎、胜利 / 失败猫叫、环境音（鸟叫、远处猫叫、偶尔狗叫）。
 */

type MusicMode = "off" | "explore" | "battle";
type CatVoiceKind = "short" | "long" | "angry" | "sad" | "happy" | "kitten" | "trill" | "yowl" | "purr" | "growl";

/** 真实猫咪录音（来自 Wikimedia Commons，许可见 public/sounds/cats/CREDITS.md）。 */
const CAT_SAMPLE_NAMES = [
  "meow_1",
  "meow_2",
  "meow_3",
  "meow_4",
  "meow_5",
  "meow_6",
  "meow_7",
  "meow_8",
  "meow_sad",
  "hiss_1",
  "yowl_1",
  "yowl_2",
  "purr_loop",
  "purr_loop2",
  // 从真实猫叫里裁出来的短促音节，专门给 Q「老吴」和 C「内个」拼猫叫节奏。
  "chatter_1",
  "chatter_2",
  "chatter_3",
  "chatter_4",
  // v1.0：真实猫嚎（CC BY-SA 4.0，JMK《aggressie》），直接做 Q「老吴」。
  "laowu_1",
  "laowu_2",
  "laowu_3"
] as const;
type CatSampleName = (typeof CAT_SAMPLE_NAMES)[number];
export type ResidentVoiceAction = "dance" | "kick" | "give" | "laugh" | "flee" | "bless" | "red";

const VOICE_KEY = "catfight-garden-voice-v1";

const MUSIC = {
  explore: {
    stepDur: 0.3125,
    melody: [0, 2, 4, -1, 4, 2, 0, -1, 1, 3, 5, -1, 4, 2, 0, -1],
    harmony: [-1, -1, 2, -1, -1, 4, -1, -1, -1, -1, 3, -1, -1, 4, -1, 2],
    melodyHz: [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5],
    bass: [130.81, 130.81, 110.0, 110.0, 87.31, 87.31, 98.0, 98.0],
    leadVol: 0.045,
    bassVol: 0.06
  },
  battle: {
    stepDur: 0.2083,
    melody: [0, 0, 3, 0, 4, 0, 3, 2, 0, 0, 3, 0, 5, 4, 3, 2],
    harmony: [-1, -1, -1, 2, -1, -1, 1, -1, -1, -1, -1, 2, -1, 3, -1, 1],
    melodyHz: [220.0, 261.63, 293.66, 329.63, 392.0, 440.0],
    bass: [110.0, 110.0, 87.31, 87.31, 98.0, 98.0, 82.41, 82.41],
    leadVol: 0.055,
    bassVol: 0.075
  }
} as const;

const RESIDENT_LINES: Record<ResidentVoiceAction, { text: string; rate: number; pitch: number; prefer: "male" | "female" | "any" }[]> = {
  kick: [
    { text: "去去去！", rate: 1.25, pitch: 0.85, prefer: "male" },
    { text: "走开！", rate: 1.3, pitch: 0.95, prefer: "male" },
    { text: "哎哟喂！", rate: 1.15, pitch: 1.05, prefer: "female" }
  ],
  laugh: [
    { text: "哈哈哈哈！", rate: 1.2, pitch: 1.15, prefer: "female" },
    { text: "这猫真逗！", rate: 1.15, pitch: 1.05, prefer: "male" }
  ],
  dance: [
    { text: "来，一起跳！", rate: 1.1, pitch: 1.2, prefer: "female" },
    { text: "动次打次！", rate: 1.2, pitch: 1.1, prefer: "female" }
  ],
  give: [
    { text: "给你吃！", rate: 1.1, pitch: 1.0, prefer: "male" },
    { text: "接着！", rate: 1.2, pitch: 1.05, prefer: "any" }
  ],
  flee: [
    { text: "妈呀！", rate: 1.3, pitch: 1.2, prefer: "female" },
    { text: "救命啊！", rate: 1.35, pitch: 1.1, prefer: "any" }
  ],
  red: [
    { text: "反了你了！", rate: 1.1, pitch: 0.85, prefer: "male" },
    { text: "岂有此理！", rate: 1.05, pitch: 0.9, prefer: "male" }
  ],
  bless: [
    { text: "善哉，善哉。", rate: 0.85, pitch: 0.9, prefer: "male" },
    { text: "有慧根。", rate: 0.9, pitch: 1.0, prefer: "male" }
  ]
};

export interface AudioDebugState {
  hasContext: boolean;
  contextState: string;
  muted: boolean;
  voiceEnabled: boolean;
  musicMode: MusicMode;
  voiceCues: number;
  voiceSkipped: number;
  sfxCues: number;
  lastVoice: string;
  speechVoice: string | null;
  busesReady: boolean;
  /** 真实猫叫录音加载情况（v0.6）。 */
  samplesLoaded: number;
  samplesFailed: number;
  sampleLog: string[];
  /** 经共振峰塑形播放的采样次数（v0.8：老吴 / 内个 用）。 */
  shapedCues: number;
}

export class GameAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private voiceBus: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted = false;
  private voiceEnabled = true;
  private speechAvailable = false;
  private lastSpeechAt = 0;
  private chosenVoice: SpeechSynthesisVoice | null = null;
  private chosenVoiceName: string | null = null;
  private musicMode: MusicMode = "off";
  private musicStep = 0;
  private nextNoteAt = 0;
  private ambientEnabled = false;
  private ambientAt = 3;
  private lastCatMeowAt = 0;
  private duckUntil = 0;
  private ducked = false;
  private voiceCues = 0;
  private voiceSkipped = 0;
  private sfxCues = 0;
  private lastVoice = "";
  private readonly samples = new Map<string, AudioBuffer>();
  private samplesRequested = false;
  private samplesLoaded = 0;
  private samplesFailed = 0;
  private shapedCues = 0;
  private readonly sampleLog: string[] = [];
  /** 正在播放的 Q「老吴」/ C「内个」真实猫叫片段，读条被打断时能立刻停掉。 */
  private readonly chantSources: { src: AudioBufferSourceNode; gain: GainNode }[] = [];

  constructor() {
    this.speechAvailable = typeof window !== "undefined" && "speechSynthesis" in window;
    try {
      const stored = window.localStorage.getItem(VOICE_KEY);
      if (stored === "off") this.voiceEnabled = false;
    } catch {
      // ignore
    }
    if (this.speechAvailable) {
      this.refreshVoices();
      try {
        window.speechSynthesis.addEventListener("voiceschanged", () => this.refreshVoices());
      } catch {
        // 旧浏览器没有 addEventListener
      }
    }
  }

  private refreshVoices(): void {
    if (!this.speechAvailable) return;
    try {
      const voices = window.speechSynthesis.getVoices();
      const zh = voices.filter((v) => (v.lang || "").toLowerCase().startsWith("zh"));
      const pick =
        zh.find((v) => /Xiaoxiao|Xiaoyi|Yunxi|Yunyang|Huihui|Kangkang/i.test(v.name)) ??
        zh.find((v) => /Chinese|中文|普通话/i.test(v.name + v.lang)) ??
        zh[0] ??
        null;
      this.chosenVoice = pick;
      this.chosenVoiceName = pick?.name ?? null;
    } catch {
      this.chosenVoice = null;
      this.chosenVoiceName = null;
    }
  }

  private pickVoice(prefer: "male" | "female" | "any"): SpeechSynthesisVoice | null {
    if (!this.speechAvailable) return null;
    try {
      const voices = window.speechSynthesis.getVoices();
      const zh = voices.filter((v) => (v.lang || "").toLowerCase().startsWith("zh"));
      if (!zh.length) return null;
      if (prefer === "male") {
        return zh.find((v) => /Yunxi|Yunyang|Kangkang|Yunjian|男/i.test(v.name)) ?? this.chosenVoice ?? zh[0];
      }
      if (prefer === "female") {
        return zh.find((v) => /Xiaoxiao|Xiaoyi|Huihui|Yaoyao|Tingting|女/i.test(v.name)) ?? this.chosenVoice ?? zh[0];
      }
      return this.chosenVoice ?? zh[0];
    } catch {
      return null;
    }
  }

  get isMuted(): boolean {
    return this.muted;
  }

  get isVoiceEnabled(): boolean {
    return this.voiceEnabled;
  }

  get mode(): MusicMode {
    return this.musicMode;
  }

  async init(): Promise<void> {
    if (this.ctx) {
      if (this.ctx.state === "suspended") await this.ctx.resume();
      return;
    }
    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;
    try {
      const ctx = new AudioCtor();
      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : 0.6;
      master.connect(ctx.destination);
      // 三条总线：music / sfx / voice，各自独立增益。
      const musicBus = ctx.createGain();
      musicBus.gain.value = 0.62;
      musicBus.connect(master);
      const sfxBus = ctx.createGain();
      sfxBus.gain.value = 1.0;
      sfxBus.connect(master);
      const voiceBus = ctx.createGain();
      voiceBus.gain.value = this.voiceEnabled ? 1.0 : 0;
      voiceBus.connect(master);
      this.ctx = ctx;
      this.master = master;
      this.musicBus = musicBus;
      this.sfxBus = sfxBus;
      this.voiceBus = voiceBus;
      const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buffer;
      if (ctx.state === "suspended") await ctx.resume();
      // 异步预载真实猫咪录音；加载失败或还没加载完时自动退回共振峰合成猫嗓。
      void this.loadSamples();
    } catch {
      // 静默失败：没有音频设备时游戏仍可玩。
    }
  }

  /** 预载 /sounds/cats/*.mp3 真实猫声。 */
  private async loadSamples(): Promise<void> {
    const ctx = this.ctx;
    if (!ctx || this.samplesRequested) return;
    this.samplesRequested = true;
    const base = (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? "/";
    await Promise.all(
      CAT_SAMPLE_NAMES.map(async (name) => {
        try {
          const res = await fetch(`${base}sounds/cats/${name}.mp3`);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const arr = await res.arrayBuffer();
          const decoded = await ctx.decodeAudioData(arr);
          this.samples.set(name, decoded);
          this.samplesLoaded = this.samples.size;
        } catch {
          this.samplesFailed += 1;
        }
      })
    );
  }

  private playSample(
    name: CatSampleName,
    opts: { volume?: number; rate?: number; bus?: GainNode | null; loopSeconds?: number; delay?: number; track?: boolean } = {}
  ): boolean {
    const ctx = this.ctx;
    const buffer = this.samples.get(name);
    const bus = opts.bus ?? this.sfxBus;
    if (!ctx || !buffer || !bus) return false;
    try {
      const when = ctx.currentTime + Math.max(0, opts.delay ?? 0);
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.playbackRate.value = Math.max(0.5, Math.min(2, opts.rate ?? 1));
      const gain = ctx.createGain();
      const vol = Math.max(0.001, opts.volume ?? 1);
      src.connect(gain).connect(bus);
      if (opts.loopSeconds) {
        // 呼噜：循环播放一小段真实呼噜，带淡入淡出。
        const dur = opts.loopSeconds;
        src.loop = true;
        gain.gain.setValueAtTime(0.0001, when);
        gain.gain.exponentialRampToValueAtTime(vol, when + 0.14);
        gain.gain.setValueAtTime(vol, when + Math.max(0.2, dur - 0.45));
        gain.gain.exponentialRampToValueAtTime(0.0001, when + dur);
        src.start(when);
        src.stop(when + dur + 0.06);
      } else {
        gain.gain.value = vol;
        src.start(when);
      }
      if (opts.track) {
        const entry = { src, gain };
        this.chantSources.push(entry);
        src.onended = () => {
          const i = this.chantSources.indexOf(entry);
          if (i >= 0) this.chantSources.splice(i, 1);
        };
      }
      this.sampleLog.push(name);
      if (this.sampleLog.length > 24) this.sampleLog.shift();
      return true;
    } catch {
      return false;
    }
  }

  /**
   * 共振峰塑形的真实猫叫（v0.8）：声源仍然是 /sounds/cats 里的**真实猫叫录音**，
   * 但让它依次通过 3 个滑动带通滤波器（F1 / F2 / F3），把元音往目标音节上掰：
   *   「老」= a→o 的张口滑音，「吴」= u 的圆唇长音，「内」= ei 前高元音，「个」= ə 短促收尾。
   * 这样听起来还是猫的嗓子，但空耳会更像在喊“老吴 / 内个”。
   */
  private playFormantSample(
    name: CatSampleName,
    opts: {
      volume?: number;
      rate?: number;
      /** 0 → 40% → 100% 的变速曲线（用来做“先升后降”的猫嚎音高弧线）。 */
      rateCurve?: [number, number, number];
      delay?: number;
      offset?: number;
      duration?: number;
      track?: boolean;
      f1: [number, number, number];
      f2: [number, number, number];
      f3?: [number, number, number];
      q?: [number, number, number];
      direct?: number;
    }
  ): boolean {
    const ctx = this.ctx;
    const buffer = this.samples.get(name);
    const bus = this.sfxBus;
    if (!ctx || !buffer || !bus) return false;
    try {
      const when = ctx.currentTime + Math.max(0, opts.delay ?? 0);
      const clampRate = (r: number): number => Math.max(0.5, Math.min(2, r));
      const rate0 = clampRate(opts.rateCurve?.[0] ?? opts.rate ?? 1);
      const rate1 = clampRate(opts.rateCurve?.[1] ?? rate0);
      const rate2 = clampRate(opts.rateCurve?.[2] ?? rate0);
      const avgRate = (rate0 + rate1 + rate2) / 3;
      const offset = Math.max(0, Math.min(buffer.duration - 0.03, opts.offset ?? 0));
      const realDur = Math.max(0.05, opts.duration ?? (buffer.duration - offset) / avgRate);
      const vol = Math.max(0.001, opts.volume ?? 1);
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      if (opts.rateCurve) {
        // 0 → 40% → 100% 的变速：猫的“嗷呜”从低到高再落下来。
        src.playbackRate.setValueAtTime(rate0, when);
        src.playbackRate.linearRampToValueAtTime(rate1, when + realDur * 0.4);
        src.playbackRate.linearRampToValueAtTime(rate2, when + realDur);
      } else {
        src.playbackRate.value = rate0;
      }
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, when);
      gain.gain.exponentialRampToValueAtTime(vol, when + 0.014);
      gain.gain.setValueAtTime(vol, when + Math.max(0.03, realDur - 0.07));
      gain.gain.exponentialRampToValueAtTime(0.0001, when + realDur);
      gain.connect(bus);
      const band = (points: [number, number, number], q: number, level: number): void => {
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.Q.value = q;
        filter.frequency.setValueAtTime(points[0], when);
        filter.frequency.linearRampToValueAtTime(points[1], when + realDur * 0.45);
        filter.frequency.linearRampToValueAtTime(points[2], when + realDur);
        const g = ctx.createGain();
        g.gain.value = level;
        src.connect(filter);
        filter.connect(g).connect(gain);
      };
      // 带通会吃掉大部分能量（实测 RMS 只有原声 1/4），所以这里把各层增益一起抬高约 2.3 倍，
      // 让塑形后的「老吴 / 内个」跟普通猫叫差不多响；总线 0.6 的主音量保证不会破音。
      band(opts.f1, opts.q?.[0] ?? 6, 4.8);
      band(opts.f2, opts.q?.[1] ?? 9, 2.85);
      band(opts.f3 ?? [2700, 2500, 2300], opts.q?.[2] ?? 11, 1.0);
      // 保留一点原始的猫叫毛边，不能塑形塑成纯电子音。
      const direct = ctx.createGain();
      direct.gain.value = opts.direct ?? 0.45;
      src.connect(direct).connect(gain);
      src.start(when, offset, realDur * avgRate + 0.03);
      src.stop(when + realDur + 0.08);
      if (opts.track) {
        const entry = { src, gain };
        this.chantSources.push(entry);
        src.onended = () => {
          const i = this.chantSources.indexOf(entry);
          if (i >= 0) this.chantSources.splice(i, 1);
        };
      }
      this.shapedCues += 1;
      this.sampleLog.push(name);
      if (this.sampleLog.length > 24) this.sampleLog.shift();
      return true;
    } catch {
      return false;
    }
  }

  /** 停掉正在播放的「老吴 / 内个」真实猫叫（读条被哈气 / 出爪打断时调用）。 */
  private stopChantSamples(): void {
    while (this.chantSources.length) {
      const entry = this.chantSources.pop();
      if (!entry) continue;
      try {
        entry.src.onended = null;
        entry.src.stop();
      } catch {
        // 已经自然结束
      }
    }
  }

  private randomBetween(min: number, max: number): number {
    return min + Math.random() * (max - min);
  }

  private randomPick<T>(list: readonly T[]): T {
    return list[Math.floor(Math.random() * list.length)];
  }

  /** 按情绪选一段真实猫叫录音播放；返回 false 表示该情绪没有对应素材，需要合成兜底。 */
  private playRealCatVoice(kind: CatVoiceKind, volume: number): boolean {
    switch (kind) {
      case "short":
        return this.playSample(this.randomPick(["meow_1", "meow_2", "meow_4", "meow_6"] as const), {
          volume,
          rate: this.randomBetween(0.96, 1.08)
        });
      case "long":
        return this.playSample(this.randomPick(["meow_5", "meow_6", "meow_7"] as const), {
          volume,
          rate: this.randomBetween(0.94, 1.02)
        });
      case "kitten":
        return this.playSample(this.randomPick(["meow_4", "meow_8", "meow_1"] as const), {
          volume: volume * 0.85,
          rate: this.randomBetween(1.22, 1.4)
        });
      case "trill":
        return this.playSample("meow_8", { volume, rate: this.randomBetween(1.08, 1.18) });
      case "happy":
        return this.playSample(this.randomPick(["meow_2", "meow_3", "meow_7"] as const), {
          volume,
          rate: this.randomBetween(1.02, 1.14)
        });
      case "sad":
        return this.playSample("meow_sad", { volume, rate: this.randomBetween(0.94, 1.04) });
      case "angry":
        return this.playSample(this.randomPick(["yowl_2", "hiss_1"] as const), {
          volume: volume * 0.9,
          rate: this.randomBetween(0.95, 1.06)
        });
      case "yowl":
        return this.playSample(this.randomPick(["yowl_1", "yowl_2"] as const), {
          volume,
          rate: this.randomBetween(0.96, 1.1)
        });
      case "growl":
        return this.playSample("hiss_1", { volume: volume * 0.7, rate: this.randomBetween(0.86, 0.96) });
      case "purr":
        return this.playSample(this.randomPick(["purr_loop", "purr_loop2"] as const), {
          volume: volume * 0.9,
          rate: this.randomBetween(0.95, 1.05),
          loopSeconds: 2.4
        });
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.6, this.ctx.currentTime, 0.03);
    }
    if (muted && this.speechAvailable) window.speechSynthesis.cancel();
  }

  toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  setVoiceEnabled(enabled: boolean): void {
    this.voiceEnabled = enabled;
    try {
      window.localStorage.setItem(VOICE_KEY, enabled ? "on" : "off");
    } catch {
      // ignore
    }
    if (this.voiceBus && this.ctx) {
      this.voiceBus.gain.setTargetAtTime(enabled ? 1 : 0, this.ctx.currentTime, 0.04);
    }
    if (!enabled && this.speechAvailable) window.speechSynthesis.cancel();
  }

  toggleVoice(): boolean {
    this.setVoiceEnabled(!this.voiceEnabled);
    return this.voiceEnabled;
  }

  debugState(): AudioDebugState {
    return {
      hasContext: Boolean(this.ctx),
      contextState: this.ctx?.state ?? "none",
      muted: this.muted,
      voiceEnabled: this.voiceEnabled,
      musicMode: this.musicMode,
      voiceCues: this.voiceCues,
      voiceSkipped: this.voiceSkipped,
      sfxCues: this.sfxCues,
      lastVoice: this.lastVoice,
      speechVoice: this.chosenVoiceName,
      busesReady: Boolean(this.musicBus && this.sfxBus && this.voiceBus),
      samplesLoaded: this.samplesLoaded,
      samplesFailed: this.samplesFailed,
      sampleLog: [...this.sampleLog],
      shapedCues: this.shapedCues
    };
  }

  // ------------------------------------------------------------ 音乐 / 环境音

  setMusic(mode: MusicMode): void {
    if (this.musicMode === mode) return;
    this.musicMode = mode;
    this.musicStep = 0;
    this.nextNoteAt = this.ctx ? this.ctx.currentTime + 0.08 : 0;
  }

  setAmbient(enabled: boolean): void {
    this.ambientEnabled = enabled;
  }

  /** 人声出现时自动压低 BGM，让“老吴 / 内个 / 广播”更清楚。 */
  duckMusic(seconds = 0.9): void {
    if (!this.ctx) return;
    this.duckUntil = Math.max(this.duckUntil, this.ctx.currentTime + seconds);
  }

  /** 主循环每帧调用：调度 BGM、ducking 与环境音。 */
  update(dt: number): void {
    const ctx = this.ctx;
    const master = this.master;
    if (!ctx || !master) return;

    // BGM ducking（即使静音也更新状态，避免恢复时跳变）。
    if (this.musicBus) {
      const now = ctx.currentTime;
      const shouldDuck = now < this.duckUntil;
      if (shouldDuck !== this.ducked) {
        this.ducked = shouldDuck;
        this.musicBus.gain.setTargetAtTime(shouldDuck ? 0.26 : 0.62, now, shouldDuck ? 0.05 : 0.25);
      }
    }
    if (this.muted) return;

    // BGM：提前 0.2 秒排音符，避免卡顿。
    if (this.musicMode !== "off" && ctx.state === "running") {
      const track = MUSIC[this.musicMode];
      if (this.nextNoteAt < ctx.currentTime - 0.4) this.nextNoteAt = ctx.currentTime + 0.05;
      let guard = 0;
      while (this.nextNoteAt < ctx.currentTime + 0.2 && guard++ < 8) {
        this.scheduleMusicStep(this.nextNoteAt, this.musicStep);
        this.nextNoteAt += track.stepDur;
        this.musicStep++;
      }
    }

    // 环境音：小鸟啾啾 + 偶尔的远处猫叫 / 狗叫。
    if (this.ambientEnabled) {
      this.ambientAt -= dt;
      if (this.ambientAt <= 0) {
        this.ambientAt = 2.6 + Math.random() * 4.8;
        const now = performance.now();
        if (Math.random() < 0.24 && now - this.lastCatMeowAt > 11000) {
          this.lastCatMeowAt = now;
          const kinds: CatVoiceKind[] = ["short", "kitten", "long", "trill", "happy"];
          this.catVoice(kinds[Math.floor(Math.random() * kinds.length)], 0.42, 1);
        } else if (Math.random() < 0.08) {
          this.barkAt(ctx.currentTime + 0.02, 0.35);
        } else {
          const base = 1750 + Math.random() * 900;
          this.noteAt(base, 0.07, "sine", 0.022, ctx.currentTime + 0.02, base * 1.28, this.sfxBus);
          this.noteAt(base * 1.12, 0.06, "sine", 0.018, ctx.currentTime + 0.11, base * 0.9, this.sfxBus);
          if (Math.random() < 0.5) {
            this.noteAt(base * 1.2, 0.05, "sine", 0.014, ctx.currentTime + 0.2, base * 1.35, this.sfxBus);
          }
        }
      }
    }
  }

  private scheduleMusicStep(at: number, step: number): void {
    const track = this.musicMode === "battle" ? MUSIC.battle : MUSIC.explore;
    const s = step % 16;
    const bar = Math.floor(step / 16);
    const bus = this.musicBus ?? undefined;
    // 主旋律。
    const noteIndex = track.melody[s];
    if (noteIndex >= 0) {
      const freq = (track.melodyHz as readonly number[])[noteIndex] ?? 440;
      this.noteAt(freq, track.stepDur * 0.86, "triangle", track.leadVol, at, undefined, bus);
      if (this.musicMode === "battle") {
        this.noteAt(freq * 2, track.stepDur * 0.5, "square", track.leadVol * 0.24, at, undefined, bus);
      } else if (s % 4 === 0) {
        // 探索曲加一点像木琴的清脆泛音。
        this.noteAt(freq * 2, track.stepDur * 0.35, "sine", track.leadVol * 0.3, at, undefined, bus);
      }
      if (s === 0 || s === 8) {
        this.noteAt(freq * 0.5, track.stepDur * 2.4, "sine", track.leadVol * 0.6, at, undefined, bus);
      }
    }
    // 和声小旋律（探索更轻快、战斗更紧张）。
    const harmonyIndex = track.harmony[s];
    if (harmonyIndex >= 0) {
      const hf = (track.melodyHz as readonly number[])[harmonyIndex] ?? 440;
      this.noteAt(hf * 1.5, track.stepDur * 0.6, "triangle", track.leadVol * 0.34, at + track.stepDur * 0.5, undefined, bus);
    }
    // 贝斯：每 4 步换一个根音。
    const bassIndex = Math.floor(s / 4) % 8;
    const bass = track.bass[(bassIndex + bar * 2) % track.bass.length];
    if (s % 4 === 0) {
      this.noteAt(bass, track.stepDur * 3.4, "triangle", track.bassVol, at, undefined, bus);
      if (this.musicMode === "battle") this.noteAt(bass * 2, track.stepDur * 0.7, "sawtooth", track.bassVol * 0.25, at, undefined, bus);
    }
    // 鼓点。
    if (this.musicMode === "battle") {
      if (s % 4 === 0) this.kickAt(at, 0.14);
      if (s % 4 === 2) this.noiseAt(0.07, 0.05, 1600, at, 5200, bus);
      this.noiseAt(0.025, 0.014, 6000, at, undefined, bus);
    } else {
      if (s % 4 === 2) this.noiseAt(0.035, 0.022, 4500, at, undefined, bus);
      if (s % 8 === 0) this.kickAt(at, 0.055);
      // 沙锤感。
      if (s % 2 === 1) this.noiseAt(0.02, 0.01, 7000, at, undefined, bus);
    }
  }

  private kickAt(at: number, volume: number): void {
    const ctx = this.ctx;
    const bus = this.musicBus ?? this.master;
    if (!ctx || !bus) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(120, at);
    osc.frequency.exponentialRampToValueAtTime(46, at + 0.12);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(volume, at + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.14);
    osc.connect(gain).connect(bus);
    osc.start(at);
    osc.stop(at + 0.18);
  }

  // ------------------------------------------------------------ 底层合成

  private noteAt(
    frequency: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    at: number,
    slideTo?: number,
    bus: GainNode | null = this.sfxBus
  ): void {
    const ctx = this.ctx;
    if (!ctx || !bus || volume <= 0) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, frequency), at);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), at + duration);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(volume, at + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    osc.connect(gain).connect(bus);
    osc.start(at);
    osc.stop(at + duration + 0.05);
  }

  private noiseAt(
    duration: number,
    volume: number,
    highpass: number | undefined,
    at: number,
    lowpass?: number,
    bus: GainNode | null = this.sfxBus
  ): void {
    const ctx = this.ctx;
    const buffer = this.noiseBuffer;
    if (!ctx || !bus || !buffer || volume <= 0) return;
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(volume, at + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    let node: AudioNode = source;
    if (highpass) {
      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = highpass;
      node = node.connect(filter);
    }
    if (lowpass) {
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = lowpass;
      node = node.connect(filter);
    }
    node.connect(gain).connect(bus);
    source.start(at);
    source.stop(at + duration + 0.05);
  }

  private tone(
    frequency: number,
    duration: number,
    type: OscillatorType = "sine",
    volume = 0.22,
    when = 0,
    slideTo?: number,
    bus: GainNode | null = this.sfxBus
  ): void {
    const ctx = this.ctx;
    if (!ctx) return;
    this.sfxCues += 1;
    this.noteAt(frequency, duration, type, volume, ctx.currentTime + when, slideTo, bus);
  }

  private noise(duration: number, volume = 0.18, highpass?: number, when = 0, lowpass?: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    this.noiseAt(duration, volume, highpass, ctx.currentTime + when, lowpass, this.sfxBus);
  }

  // ------------------------------------------------------------ 共振峰猫嗓

  /**
   * 一个“音节”：锯齿/三角声门波 + 3 个带通共振峰（F1/F2/F3 滑动）+ 轻微颤音和气息。
   * 这是猫叫 / 拟声“老吴”“内个”的核心。
   */
  private formantSyllable(opts: {
    at: number;
    duration: number;
    f0: [number, number, number];
    f1: [number, number, number];
    f2: [number, number, number];
    f3: [number, number] | [number, number, number];
    volume: number;
    wave?: OscillatorType;
    vibrato?: number;
    bus?: GainNode | null;
    breath?: number;
  }): void {
    const ctx = this.ctx;
    const bus = opts.bus ?? this.sfxBus;
    if (!ctx || !bus || opts.volume <= 0) return;
    const { at, duration } = opts;
    const osc = ctx.createOscillator();
    osc.type = opts.wave ?? "sawtooth";
    osc.frequency.setValueAtTime(opts.f0[0], at);
    osc.frequency.linearRampToValueAtTime(opts.f0[1], at + duration * 0.45);
    osc.frequency.linearRampToValueAtTime(opts.f0[2], at + duration);
    // 颤音
    if (opts.vibrato) {
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 6.5;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = opts.vibrato;
      lfo.connect(lfoGain).connect(osc.frequency);
      lfo.start(at);
      lfo.stop(at + duration + 0.05);
    }
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, at);
    env.gain.exponentialRampToValueAtTime(opts.volume, at + 0.025);
    env.gain.setValueAtTime(opts.volume, at + duration * 0.55);
    env.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    env.connect(bus);
    // 直接声（保留一点锯齿的“毛边”）
    const direct = ctx.createGain();
    direct.gain.value = 0.16;
    osc.connect(direct).connect(env);
    // 三个共振峰
    const bands: [number[], number, number][] = [
      [opts.f1, 6, 1],
      [opts.f2, 9, 0.62],
      [opts.f3, 11, 0.28]
    ];
    for (const [points, q, level] of bands) {
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = q;
      filter.frequency.setValueAtTime(points[0], at);
      filter.frequency.linearRampToValueAtTime(points[1], at + duration * 0.5);
      filter.frequency.linearRampToValueAtTime(points[2] ?? points[1], at + duration);
      const g = ctx.createGain();
      g.gain.value = level * 2.2;
      osc.connect(filter);
      filter.connect(g).connect(env);
    }
    if (opts.breath) {
      this.noiseAt(duration, opts.breath, 1400, at, 5200, bus);
    }
    osc.start(at);
    osc.stop(at + duration + 0.06);
  }

  /**
   * 完整的猫叫 / 猫嗓（v0.6）：
   * 优先播放 /sounds/cats 下的**真实猫咪录音**（按情绪选片段 + 随机变调）；
   * 只有录音还没加载完或加载失败时，才退回下面的共振峰合成猫嗓。
   */
  catVoice(kind: CatVoiceKind, volumeScale = 1, variant = 0): void {
    const ctx = this.ctx;
    const bus = this.sfxBus;
    if (!ctx || !bus) return;
    const v = Math.max(0.05, volumeScale);
    // 真实录音已经做过响度归一化，增益按音量系数缩放即可。
    if (this.playRealCatVoice(kind, Math.min(1.25, 0.78 * v))) {
      this.sfxCues += 1;
      return;
    }
    const t = ctx.currentTime + 0.01;
    this.sfxCues += 1;
    switch (kind) {
      case "short": {
        const base = 560 + variant * 35;
        this.formantSyllable({ at: t, duration: 0.16, f0: [base, base * 1.35, base * 0.85], f1: [520, 980, 640], f2: [2100, 1300, 1050], f3: [3300, 3900], volume: 0.2 * v, breath: 0.05 * v });
        this.formantSyllable({ at: t + 0.14, duration: 0.24, f0: [base * 0.95, base * 1.15, base * 0.7], f1: [760, 620, 480], f2: [1400, 1150, 900], f3: [3600, 3000], volume: 0.18 * v, breath: 0.04 * v });
        break;
      }
      case "long": {
        const base = 470 + variant * 25;
        this.formantSyllable({ at: t, duration: 0.22, f0: [base, base * 1.3, base * 1.1], f1: [500, 820, 700], f2: [1900, 1400, 1200], f3: [3200, 3600], volume: 0.19 * v, breath: 0.05 * v });
        this.formantSyllable({ at: t + 0.2, duration: 0.55, f0: [base * 1.1, base * 1.05, base * 0.62], f1: [700, 560, 420], f2: [1350, 1100, 820], f3: [3400, 2700, 2500], volume: 0.17 * v, vibrato: 8, breath: 0.04 * v });
        break;
      }
      case "kitten": {
        const base = 860 + variant * 40;
        this.formantSyllable({ at: t, duration: 0.13, f0: [base, base * 1.45, base * 1.05], f1: [700, 1100, 820], f2: [2400, 1700, 1400], f3: [4000, 4500], volume: 0.16 * v, breath: 0.05 * v });
        this.formantSyllable({ at: t + 0.15, duration: 0.2, f0: [base * 1.1, base * 1.2, base * 0.85], f1: [850, 700, 560], f2: [1800, 1500, 1200], f3: [4200, 3600], volume: 0.13 * v });
        break;
      }
      case "trill": {
        const base = 620 + variant * 25;
        for (let i = 0; i < 4; i++) {
          this.formantSyllable({ at: t + i * 0.085, duration: 0.085, f0: [base * (1 + i * 0.05), base * 1.25, base * (0.95 + i * 0.03)], f1: [650, 850, 700], f2: [1800, 1600, 1450], f3: [3500, 3800], volume: 0.1 * v });
        }
        break;
      }
      case "happy": {
        const base = 700 + variant * 30;
        this.formantSyllable({ at: t, duration: 0.14, f0: [base, base * 1.5, base * 1.15], f1: [600, 1000, 760], f2: [2000, 1500, 1300], f3: [3500, 4200], volume: 0.17 * v, breath: 0.04 * v });
        this.formantSyllable({ at: t + 0.16, duration: 0.3, f0: [base * 1.15, base * 1.3, base * 0.9], f1: [820, 700, 560], f2: [1700, 1400, 1100], f3: [3800, 3200], volume: 0.16 * v, vibrato: 7, breath: 0.04 * v });
        break;
      }
      case "sad": {
        const base = 520 + variant * 20;
        this.formantSyllable({ at: t, duration: 0.35, f0: [base, base * 0.95, base * 0.7], f1: [560, 500, 420], f2: [1500, 1300, 1050], f3: [3000, 2500, 2300], volume: 0.16 * v, vibrato: 5, breath: 0.05 * v });
        this.formantSyllable({ at: t + 0.36, duration: 0.5, f0: [base * 0.75, base * 0.72, base * 0.5], f1: [460, 400, 330], f2: [1200, 1000, 820], f3: [2600, 2200, 2000], volume: 0.14 * v, vibrato: 6, breath: 0.05 * v });
        break;
      }
      case "angry": {
        const base = 420 + variant * 20;
        this.formantSyllable({ at: t, duration: 0.2, f0: [base * 1.1, base * 1.5, base * 0.95], f1: [520, 760, 520], f2: [1500, 1100, 850], f3: [2800, 2200], volume: 0.2 * v, wave: "square", breath: 0.1 * v });
        this.formantSyllable({ at: t + 0.17, duration: 0.28, f0: [base, base * 1.2, base * 0.72], f1: [620, 480, 380], f2: [1300, 1000, 780], f3: [2500, 2000], volume: 0.18 * v, wave: "sawtooth", breath: 0.08 * v });
        this.noiseAt(0.3, 0.12 * v, 2300, t, 6000);
        break;
      }
      case "yowl": {
        const base = 480 + variant * 20;
        this.formantSyllable({ at: t, duration: 0.45, f0: [base, base * 1.45, base * 1.35], f1: [500, 950, 850], f2: [1900, 1500, 1300], f3: [3400, 3800], volume: 0.22 * v, vibrato: 9, breath: 0.07 * v });
        this.formantSyllable({ at: t + 0.4, duration: 0.55, f0: [base * 1.3, base * 1.1, base * 0.55], f1: [800, 640, 380], f2: [1400, 1100, 800], f3: [3200, 2500, 2100], volume: 0.2 * v, vibrato: 12, breath: 0.07 * v });
        break;
      }
      case "purr": {
        const start = t;
        for (let i = 0; i < 7; i++) {
          this.noiseAt(0.09, 0.07 * v, 120, start + i * 0.13, 420);
          this.noteAt(74, 0.09, "triangle", 0.05 * v, start + i * 0.13, 66, bus);
        }
        break;
      }
      case "growl": {
        this.formantSyllable({ at: t, duration: 0.4, f0: [150, 170, 120], f1: [420, 500, 380], f2: [900, 800, 700], f3: [2200, 1900], volume: 0.15 * v, wave: "sawtooth", vibrato: 14, breath: 0.08 * v });
        this.noiseAt(0.35, 0.08 * v, 90, t, 380);
        break;
      }
    }
  }

  // ------------------------------------------------------------ 语音（人声 + 合成和声）

  private logVoiceCue(cue: string): boolean {
    if (!this.voiceEnabled) {
      this.voiceSkipped += 1;
      return false;
    }
    this.voiceCues += 1;
    this.lastVoice = cue;
    return true;
  }

  private speak(text: string, rate = 1.15, pitch = 1.1, volume = 0.75, prefer: "male" | "female" | "any" = "any", echo = false): boolean {
    if (!this.speechAvailable || this.muted || !this.voiceEnabled) return false;
    try {
      if (!echo) window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "zh-CN";
      utterance.rate = rate;
      utterance.pitch = pitch;
      utterance.volume = Math.min(1, volume);
      const voice = this.pickVoice(prefer);
      if (voice) utterance.voice = voice;
      window.speechSynthesis.speak(utterance);
      this.lastSpeechAt = performance.now();
      return true;
    } catch {
      return false;
    }
  }

  private speechBusy(): boolean {
    if (!this.speechAvailable) return false;
    try {
      return window.speechSynthesis.speaking || window.speechSynthesis.pending;
    } catch {
      return false;
    }
  }

  /**
   * Q「老吴」：B 站哈基米视频的空耳梗——原版是 2010 年橘猫 Tigger 洗澡时拉长、凄厉的“嗷呜 / Nooo”，
   * 被听成“老吴～”（不是人喊名字）。对照用户提供的 B 站视频（BV1wX8d6gEb2 前 20 秒：0.25–1.75s 是连串短叫“内个内个”，
   * 2.85–3.5s / 4.5–7.8s / 7.9–9.1s 是长嚎“老吴”，基频约 240–400 Hz、0.8–1.5 秒）：
   * 之前的做法是拿软绵绵的求饶猫叫加滤波拼出来的，F0 在 500 Hz 以上、长度也不对，所以听着永远像“喵喵”。
   * v1.0 直接换成**真实猫嚎录音**（来自 Wikimedia Commons 的 JMK《Felis silvestris catus, aggressie》CC BY-SA 4.0，
   * 基频实测约 240–370 Hz、1.1–1.6 秒的自然下滑/拱形长嚎，与参考视频“老吴”几乎同一类声音）：
   *   - 从 laowu_1（1.15s）/ laowu_2（1.50s）/ laowu_3（1.60s）随机挑一段直接播放，只做 ±4% 的轻微变调；
   *   - 不再加合成“老吴”和声，不再切成两段——就是真猫真嚎；
   *   - 录音不可用时才退回纯合成“嗷呜——”。
   * 走 sfx 总线（猫叫），不受「语音」开关影响，只受 M 全部静音影响。
   */
  laoWu(): void {
    const ctx = this.ctx;
    if (!ctx) return;
    this.stopChantSamples();
    this.sfxCues += 1;
    this.duckMusic(1.8);
    const played = this.playSample(this.randomPick(["laowu_1", "laowu_2", "laowu_3"] as const), {
      volume: 0.98,
      rate: this.randomBetween(0.96, 1.04),
      track: true
    });
    if (played) return;
    // ---- 录音不可用：纯合成“嗷呜——”
    const t = ctx.currentTime + 0.01;
    this.formantSyllable({ at: t, duration: 0.3, f0: [260, 420, 380], f1: [700, 920, 780], f2: [1600, 1900, 1400], f3: [3300, 3700], volume: 0.17, vibrato: 8, breath: 0.05 });
    this.formantSyllable({ at: t + 0.27, duration: 0.7, f0: [380, 360, 220], f1: [780, 560, 360], f2: [1300, 1000, 720], f3: [3200, 2600, 2250], volume: 0.17, vibrato: 10, breath: 0.05 });
  }

  /**
   * C「内个」：对照用户视频 BV1wX8d6gEb2 前 20 秒：0.25–1.75s 是 **5 声连串短叫**（每声约 0.3 秒，基频约 250–300 Hz，
   * 几乎平直或略升），听起来像“内个内个内个内个内个”。之前两版都做错了：v0.8 是 8 个 0.1 秒高音脆响；
   * v0.9 是低吼底噪 + 10 个 0.1 秒碎音节。v1.0 改成 **5 声真实猫叫**（meow_8 基频约 550Hz、meow_6 约 615Hz），
   * 每声 0.29s、间隔 0.31s：rateCurve [0.45, 0.52, 0.45] 把它降到约 250–330Hz（原版实测 250–300Hz；
   * 试听渲染用自相关峰逐声验证过）；声内用共振峰从“内”（F2≈1950）滑到“个”（F2≈1150）；不用合成和声、不用底噪。
   * 总长约 1.55s，与参考的 5 声连叫一致。
   */
  neiGe(): void {
    const ctx = this.ctx;
    if (!ctx) return;
    this.stopChantSamples();
    this.sfxCues += 1;
    this.duckMusic(1.8);
    let any = false;
    for (let k = 0; k < 5; k++) {
      const rate = 0.45 + k * 0.012;
      any =
        this.playFormantSample(this.randomPick(["meow_8", "meow_6"] as const), {
          volume: 0.95 - k * 0.02,
          rateCurve: [rate, rate + 0.07, rate],
          offset: this.randomBetween(0.0, 0.02),
          duration: 0.29,
          delay: k * 0.31,
          f1: [480, 500, 450],
          f2: [1950, 1650, 1150],
          f3: [2800, 2650, 2400],
          direct: 0.56,
          track: true
        }) || any;
    }
    if (any) return;
    // ---- 兜底：合成 5 声低音短叫（nei→ge）
    const t = ctx.currentTime + 0.01;
    for (let i = 0; i < 5; i++) {
      const base = 300 + i * 8;
      const at = t + i * 0.31;
      this.formantSyllable({ at, duration: 0.13, f0: [base, base * 1.12, base], f1: [480, 520, 450], f2: [1850, 2000, 1600], f3: [2800, 2900], volume: 0.15, wave: "sawtooth", breath: 0.03 });
      this.formantSyllable({ at: at + 0.14, duration: 0.12, f0: [base * 0.95, base * 0.9, base * 0.8], f1: [520, 460, 400], f2: [1300, 1200, 1050], f3: [2500, 2400], volume: 0.14, wave: "sawtooth", breath: 0.03 });
    }
  }

  chantStop(): void {
    this.stopChantSamples();
    if (this.speechAvailable && !this.muted) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }

  announce(text: string, rate = 1.05, pitch = 1): void {
    // 广播是系统播报，不占用“老吴 / 内个”的语音开关计数，但也尊重语音总开关。
    if (!this.voiceEnabled) return;
    if (performance.now() - this.lastSpeechAt < 800) return;
    this.voiceCues += 1;
    this.lastVoice = "announce";
    const ctx = this.ctx;
    const t = ctx ? ctx.currentTime + 0.01 : 0;
    // 先来两下“叮咚”的广播提示音。
    if (ctx) {
      this.noteAt(880, 0.35, "sine", 0.1, t, undefined, this.voiceBus);
      this.noteAt(660, 0.45, "sine", 0.1, t + 0.26, undefined, this.voiceBus);
      this.noiseAt(0.3, 0.02, 800, t, 3500, this.voiceBus);
    }
    const ok = this.speak(text, rate, pitch, 0.8, "any");
    if (!ok) {
      // 没有 TTS：用“乡村大喇叭”的旋律代替。
      if (ctx) {
        const notes = [523, 659, 784, 659, 523];
        notes.forEach((f, i) => this.noteAt(f, 0.22, "triangle", 0.1, ctx.currentTime + 0.7 + i * 0.2, undefined, this.voiceBus));
      }
    }
    this.duckMusic(2.2);
  }

  /** 居民被哈气后的短台词（能说中文就说，不能说就“嘟嘟囔囔”）。 */
  residentVoice(action: ResidentVoiceAction, _style?: string): void {
    if (!this.logVoiceCue(`resident:${action}`)) return;
    const ctx = this.ctx;
    if (!ctx) return;
    const lines = RESIDENT_LINES[action] ?? RESIDENT_LINES.laugh;
    const line = lines[Math.floor(Math.random() * lines.length)];
    const ok = this.speak(line.text, line.rate, line.pitch, 0.85, line.prefer);
    if (!ok) {
      this.babble(action, ctx.currentTime + 0.01);
    }
    this.duckMusic(1.0);
  }

  /** 没语音时的拟声“说话”：两三个音节的小嘟囔。 */
  private babble(action: ResidentVoiceAction, at: number): void {
    const happy = action === "laugh" || action === "dance" || action === "give" || action === "bless";
    const syllables = happy ? 3 : 2;
    for (let i = 0; i < syllables; i++) {
      const base = (happy ? 330 : 230) * (1 + i * 0.08);
      this.formantSyllable({
        at: at + i * 0.17,
        duration: 0.13,
        f0: [base, base * 1.12, base * 0.92],
        f1: [happy ? 620 : 480, happy ? 820 : 520, 500],
        f2: [happy ? 1600 : 1150, happy ? 1900 : 1200, 1200],
        f3: [2700, 2800],
        volume: 0.11,
        wave: "sawtooth",
        bus: this.voiceBus,
        breath: 0.02
      });
    }
  }

  // ------------------------------------------------------------ 常用音效

  uiClick(): void {
    this.tone(640, 0.07, "triangle", 0.12, 0, 760);
  }

  /** 猫叫：short / long / kitten / trill 等随机变化，不再是固定两声滑音。 */
  meow(high = false, volumeScale = 1): void {
    const kinds: CatVoiceKind[] = high ? ["kitten", "happy", "short"] : ["short", "long", "trill"];
    this.catVoice(kinds[Math.floor(Math.random() * kinds.length)], volumeScale, Math.floor(Math.random() * 3));
  }

  /** 指定情绪的猫叫，供胜利 / 失败 / 受击 / 事件等调用。 */
  catMood(kind: CatVoiceKind, volumeScale = 1): void {
    this.catVoice(kind, volumeScale, Math.floor(Math.random() * 3));
  }

  hiss(): void {
    // 真实哈气录音；录音不可用时才用噪声 + 低吼合成兜底。
    if (this.playSample("hiss_1", { volume: 0.92, rate: this.randomBetween(0.94, 1.08) })) {
      this.noise(0.16, 0.06, 2400);
      this.sfxCues += 1;
      return;
    }
    this.noise(0.4, 0.24, 2300);
    this.tone(120, 0.24, "sawtooth", 0.06, 0, 70);
    this.catVoice("growl", 0.9, 0);
  }

  gum(): void {
    this.tone(360, 0.18, "sine", 0.1, 0, 620);
    this.tone(620, 0.28, "sine", 0.12, 0.2, 870);
    this.noise(0.08, 0.05, 900, 0.12, 2400);
    // 嚼口香糖的“吧唧”两下。
    this.noise(0.06, 0.07, 500, 0.05, 1800);
    this.noise(0.05, 0.05, 600, 0.32, 1900);
  }

  heal(): void {
    [523, 659, 784].forEach((f, i) => this.tone(f, 0.2, "triangle", 0.1, i * 0.08));
    this.catVoice("trill", 0.7, 1);
  }

  whack(heavy = false): void {
    this.noise(heavy ? 0.16 : 0.1, heavy ? 0.3 : 0.2, 320, 0, 2800);
    this.tone(heavy ? 140 : 190, heavy ? 0.2 : 0.12, "sine", heavy ? 0.34 : 0.25, 0, 55);
    // 拍击的“啪”高频层。
    this.noise(0.045, heavy ? 0.2 : 0.13, 1500, 0.005, 6500);
  }

  crit(): void {
    this.whack(true);
    this.tone(880, 0.16, "square", 0.08, 0.02, 1320);
    this.tone(1320, 0.25, "triangle", 0.09, 0.08, 1760);
    this.noise(0.3, 0.12, 1400, 0.02, 6000);
    // 暴击时猫的拖长嚎叫。
    this.catVoice("yowl", 0.75, 1);
  }

  block(): void {
    this.hiss();
    this.tone(230, 0.1, "square", 0.1, 0, 150);
  }

  counter(): void {
    this.block();
    this.tone(880, 0.14, "triangle", 0.08, 0.05, 1240);
  }

  click(): void {
    this.tone(270, 0.04, "square", 0.09, 0, 300);
  }

  fightStart(): void {
    this.tone(196, 0.22, "sawtooth", 0.1, 0, 220);
    this.tone(293, 0.28, "sawtooth", 0.1, 0.18, 330);
    this.tone(392, 0.4, "sawtooth", 0.09, 0.36, 440);
    this.catVoice("angry", 0.9, Math.floor(Math.random() * 3));
  }

  win(): void {
    [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.24, "triangle", 0.12, i * 0.11));
    [1318, 1568].forEach((f, i) => this.tone(f, 0.3, "triangle", 0.08, 0.48 + i * 0.1));
    this.catVoice("happy", 0.8, 0);
  }

  lose(): void {
    [392, 330, 262].forEach((f, i) => this.tone(f, 0.28, "triangle", 0.12, i * 0.14));
    this.catVoice("sad", 0.75, 1);
  }

  faceUp(): void {
    this.tone(660, 0.12, "triangle", 0.1, 0, 880);
    this.tone(990, 0.18, "triangle", 0.08, 0.1);
  }

  faceDown(): void {
    this.tone(440, 0.15, "triangle", 0.1, 0, 300);
  }

  eventBell(): void {
    [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.4, "sine", 0.08, i * 0.08));
  }

  kick(): void {
    this.noise(0.2, 0.3, 150, 0, 1600);
    this.tone(110, 0.25, "sine", 0.32, 0, 45);
    this.tone(700, 0.3, "triangle", 0.08, 0.05, 140);
    // 被踹飞时猫的“嗷——”。
    this.catVoice("yowl", 0.8, 2);
  }

  eat(): void {
    this.noise(0.11, 0.14, 700, 0, 2800);
    this.noise(0.1, 0.11, 500, 0.13, 2200);
    this.tone(440, 0.12, "sine", 0.05, 0.14, 620);
  }

  sleep(): void {
    this.tone(330, 0.7, "sine", 0.06, 0, 220);
    this.tone(260, 0.9, "sine", 0.05, 0.5, 170);
    this.catVoice("purr", 0.8, 0);
  }

  dash(): void {
    this.noise(0.22, 0.12, 900, 0, 4200);
    this.tone(300, 0.16, "sine", 0.1, 0, 520);
  }

  // ------------------------------------------------------------ 其他音效

  /** 爪风 / 挥空。 */
  swing(): void {
    this.noise(0.14, 0.13, 1100, 0, 4600);
    this.tone(420, 0.12, "sine", 0.06, 0, 250);
  }

  /** 口香糖泡泡破掉。 */
  bubblePop(): void {
    this.tone(900, 0.08, "sine", 0.14, 0, 320);
    this.noise(0.05, 0.1, 1200, 0.01, 4000);
  }

  /** 连击 / 连点计数。 */
  combo(step = 0): void {
    const f = 520 + (step % 6) * 70;
    this.tone(f, 0.06, "square", 0.07, 0, f * 1.35);
  }

  /** NPC 互殴的叮当声 + 短猫叫。 */
  clash(): void {
    this.noise(0.08, 0.16, 600, 0, 3600);
    this.tone(240, 0.1, "triangle", 0.14, 0, 120);
    this.catVoice("short", 0.45, Math.floor(Math.random() * 3));
  }

  /** 围观 / 获胜时的欢呼。 */
  cheer(): void {
    this.noise(0.5, 0.07, 700, 0, 2600);
    [660, 880, 1100].forEach((f, i) => this.tone(f, 0.22, "triangle", 0.05, i * 0.08));
  }

  /** 小狗汪汪（带一点胸腔共鸣）。 */
  bark(): void {
    this.barkAt(this.ctx ? this.ctx.currentTime + 0.01 : 0, 1);
  }

  private barkAt(at: number, scale: number): void {
    const bus = this.sfxBus;
    if (!this.ctx || !bus) return;
    this.noiseAt(0.06, 0.1 * scale, 300, at, 1600, bus);
    this.noteAt(290, 0.1, "sawtooth", 0.12 * scale, at, 160, bus);
    this.noteAt(250, 0.1, "sawtooth", 0.1 * scale, at + 0.16, 140, bus);
    this.noiseAt(0.05, 0.08 * scale, 400, at + 0.16, 1500, bus);
  }

  /** 呼噜呼噜（睡觉 / 投喂）。 */
  purr(): void {
    this.catVoice("purr", 1, 0);
  }

  /** 走路脚步：非常轻的沙沙声 + 小落点，只在移动时按节拍触发。 */
  footstep(surface: "grass" | "stone" | "road" = "road"): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = ctx.currentTime + 0.005;
    if (surface === "grass") {
      this.noiseAt(0.06, 0.035, 600, t, 2400, this.sfxBus);
    } else {
      this.noiseAt(0.035, 0.04, 900, t, 3200, this.sfxBus);
      this.noteAt(surface === "stone" ? 110 : 85, 0.04, "sine", 0.03, t, 60, this.sfxBus);
    }
    this.sfxCues += 1;
  }
}
