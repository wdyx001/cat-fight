/**
 * 占位音效：全部用 WebAudio 合成，不需要任何外部资源。
 * 首次用户手势（点击“加入大世界”）后 unlock。
 */
export class Sfx {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private mutedFlag = false;
  private noiseBuffer: AudioBuffer | null = null;

  get muted(): boolean {
    return this.mutedFlag;
  }

  unlock(): void {
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.mutedFlag ? 0 : 0.6;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
  }

  setMuted(muted: boolean): void {
    this.mutedFlag = muted;
    if (this.master) this.master.gain.value = muted ? 0 : 0.6;
  }

  private ready(): boolean {
    if (!this.ctx || !this.master) return false;
    if (this.ctx.state === "suspended") void this.ctx.resume();
    return true;
  }

  private tone(
    freq: number,
    dur: number,
    type: OscillatorType,
    gain: number,
    slideTo?: number,
    delay = 0
  ): void {
    if (!this.ready() || !this.ctx || !this.master) return;
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo !== undefined) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  private noise(dur: number, gain: number, filterFreq: number, delay = 0): void {
    if (!this.ready() || !this.ctx || !this.master) return;
    if (!this.noiseBuffer) {
      const len = Math.floor(this.ctx.sampleRate * 0.5);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;
    }
    const t0 = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = filterFreq;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(Math.max(0.0002, gain), t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.master);
    src.start(t0);
    src.stop(t0 + dur + 0.02);
  }

  meow(): void {
    this.tone(700, 0.16, "triangle", 0.16, 980);
    this.tone(920, 0.24, "triangle", 0.13, 540, 0.1);
  }

  hiss(): void {
    this.noise(0.32, 0.22, 2200);
    this.tone(220, 0.28, "sawtooth", 0.05, 120);
  }

  shout(): void {
    this.tone(190, 0.18, "sawtooth", 0.11, 130);
    this.tone(145, 0.3, "square", 0.07, 95, 0.08);
    try {
      const synth = window.speechSynthesis;
      if (synth && !this.mutedFlag) {
        synth.cancel();
        const utter = new SpeechSynthesisUtterance("老吴！");
        utter.lang = "zh-CN";
        utter.rate = 1.15;
        utter.pitch = 0.8;
        synth.speak(utter);
      }
    } catch {
      // speechSynthesis 不可用就只用合成音
    }
  }

  slap(heavy = false): void {
    this.noise(heavy ? 0.16 : 0.09, heavy ? 0.3 : 0.2, 800);
    this.tone(heavy ? 95 : 150, heavy ? 0.2 : 0.1, "sine", heavy ? 0.2 : 0.13, 50);
    if (heavy) this.tone(230, 0.12, "square", 0.06, 80);
  }

  hit(heavy = false): void {
    this.noise(heavy ? 0.2 : 0.12, heavy ? 0.26 : 0.17, 500);
    this.tone(heavy ? 180 : 240, 0.14, "triangle", 0.1, 90);
  }

  puff(): void {
    this.tone(180, 0.45, "sawtooth", 0.06, 520);
    this.noise(0.4, 0.08, 1200);
  }

  click(): void {
    this.tone(1250, 0.045, "square", 0.08, 900);
  }

  win(): void {
    [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.18, "triangle", 0.14, undefined, i * 0.11));
  }

  lose(): void {
    [440, 370, 294, 220].forEach((f, i) => this.tone(f, 0.22, "sawtooth", 0.1, undefined, i * 0.13));
  }

  ko(): void {
    this.tone(420, 0.28, "square", 0.1, 90);
    this.noise(0.25, 0.12, 500);
  }

  respawn(): void {
    [330, 440, 660].forEach((f, i) => this.tone(f, 0.16, "triangle", 0.1, undefined, i * 0.09));
  }

  emote(): void {
    this.tone(880, 0.1, "triangle", 0.08, 1100);
    this.tone(1180, 0.12, "triangle", 0.06, 950, 0.08);
  }
}
