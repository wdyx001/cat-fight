import * as THREE from "three";

/**
 * 轻量战斗演出层：
 * - 漫画风飘字（伤害 / 暴击 / 哈气 / 重拍 / 回血 / 士气）；
 * - 粒子（打击火花、尘土、彩带、泡泡、羽毛）；
 * - 地面冲击环、爪痕弧光、星星。
 * 全部是 Three.js 世界空间对象，会跟着相机和遮挡关系走；不依赖 DOM 排版。
 */

interface FloatItem {
  sprite: THREE.Sprite;
  material: THREE.SpriteMaterial;
  maxLife: number;
  life: number;
  vy: number;
  drift: number;
  baseSize: number;
  aspect: number;
  sway: number;
}

interface ParticleItem {
  mesh: THREE.Mesh;
  material: THREE.MeshBasicMaterial;
  vel: THREE.Vector3;
  spin: THREE.Vector3;
  life: number;
  maxLife: number;
  gravity: number;
  drag: number;
  baseScale: number;
}

interface RingItem {
  mesh: THREE.Mesh;
  material: THREE.MeshBasicMaterial;
  life: number;
  maxLife: number;
  from: number;
  to: number;
  flat: boolean;
}

interface SlashItem {
  mesh: THREE.Mesh;
  material: THREE.MeshBasicMaterial;
  life: number;
  maxLife: number;
  from: number;
  to: number;
}

export interface FloatOptions {
  color?: string;
  outline?: string;
  size?: number;
  life?: number;
  rise?: number;
  drift?: number;
}

export interface BurstOptions {
  colors?: string[];
  count?: number;
  speed?: number;
  life?: number;
  size?: number;
  gravity?: number;
  up?: number;
  spread?: number;
}

const textureCache = new Map<string, { texture: THREE.CanvasTexture; aspect: number }>();

function comicTexture(text: string, color: string, outline: string): { texture: THREE.CanvasTexture; aspect: number } {
  const key = `${text}|${color}|${outline}`;
  const cached = textureCache.get(key);
  if (cached) return cached;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");
  const fontPx = 104;
  const font = `900 ${fontPx}px "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif`;
  ctx.font = font;
  const metrics = ctx.measureText(text);
  const pad = 34;
  canvas.width = Math.ceil(metrics.width + pad * 2);
  canvas.height = Math.ceil(fontPx * 1.32);
  const c = ctx;
  c.font = font;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.lineJoin = "round";
  c.lineCap = "round";
  c.strokeStyle = outline;
  c.lineWidth = 20;
  c.strokeText(text, canvas.width / 2, canvas.height / 2 + 4);
  c.fillStyle = color;
  c.fillText(text, canvas.width / 2, canvas.height / 2 + 4);
  // 顶部高光，漫画字更立体。
  const g = c.createLinearGradient(0, 10, 0, canvas.height * 0.55);
  g.addColorStop(0, "rgba(255,255,255,0.34)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = g;
  c.fillText(text, canvas.width / 2, canvas.height / 2 + 4);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 2;
  const result = { texture, aspect: canvas.width / canvas.height };
  textureCache.set(key, result);
  return result;
}

export class Vfx {
  readonly group = new THREE.Group();
  private readonly floats: FloatItem[] = [];
  private readonly particles: ParticleItem[] = [];
  private readonly rings: RingItem[] = [];
  private readonly slashes: SlashItem[] = [];
  private readonly particleGeo = new THREE.SphereGeometry(1, 6, 4);
  private readonly ringGeo = new THREE.RingGeometry(0.72, 1, 28);
  private readonly tmpColor = new THREE.Color();
  private time = 0;

  constructor(scene: THREE.Scene) {
    scene.add(this.group);
  }

  /** 漫画飘字。position 是文字中心大致位置。 */
  text(text: string, position: THREE.Vector3, options: FloatOptions = {}): void {
    const color = options.color ?? "#fff3c4";
    const outline = options.outline ?? "#241a12";
    const { texture, aspect } = comicTexture(text, color, outline);
    const material = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      fog: false
    });
    const sprite = new THREE.Sprite(material);
    const size = options.size ?? 0.62;
    sprite.position.copy(position);
    sprite.scale.set(size * aspect, size, 1);
    sprite.renderOrder = 60;
    this.group.add(sprite);
    const maxLife = options.life ?? 0.95;
    this.floats.push({
      sprite,
      material,
      maxLife,
      life: maxLife,
      vy: options.rise ?? 1.15,
      drift: options.drift ?? (Math.random() - 0.5) * 0.6,
      baseSize: size,
      aspect,
      sway: Math.random() * Math.PI * 2
    });
  }

  /** 粒子爆裂：火花、尘土、彩带、泡泡都能用。 */
  burst(position: THREE.Vector3, options: BurstOptions = {}): void {
    const colors = options.colors ?? ["#fff0a8", "#ffd24a", "#ff9a52"];
    const count = options.count ?? 14;
    const speed = options.speed ?? 3.2;
    const life = options.life ?? 0.5;
    const size = options.size ?? 0.07;
    const spread = options.spread ?? 0.25;
    for (let i = 0; i < count; i++) {
      const material = new THREE.MeshBasicMaterial({
        color: colors[i % colors.length],
        transparent: true,
        opacity: 1,
        depthWrite: false
      });
      const mesh = new THREE.Mesh(this.particleGeo, material);
      const scale = size * (0.6 + Math.random() * 0.8);
      mesh.scale.setScalar(scale);
      mesh.position.set(
        position.x + (Math.random() - 0.5) * spread,
        position.y + (Math.random() - 0.5) * spread,
        position.z + (Math.random() - 0.5) * spread
      );
      const theta = Math.random() * Math.PI * 2;
      const elevation = (Math.random() - 0.25) * Math.PI * 0.8;
      const v = speed * (0.45 + Math.random() * 0.75);
      const vel = new THREE.Vector3(
        Math.cos(theta) * Math.cos(elevation) * v,
        Math.sin(elevation) * v + (options.up ?? 1.1),
        Math.sin(theta) * Math.cos(elevation) * v
      );
      this.group.add(mesh);
      this.particles.push({
        mesh,
        material,
        vel,
        spin: new THREE.Vector3((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8),
        life: life * (0.65 + Math.random() * 0.55),
        maxLife: life,
        gravity: options.gravity ?? 7.5,
        drag: 1.6,
        baseScale: scale
      });
    }
  }

  /** 地面冲击环。 */
  ring(position: THREE.Vector3, options: { color?: string; life?: number; from?: number; to?: number } = {}): void {
    const material = new THREE.MeshBasicMaterial({
      color: options.color ?? "#ffe9a8",
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(this.ringGeo, material);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(position.x, 0.07, position.z);
    mesh.scale.setScalar(options.from ?? 0.5);
    mesh.renderOrder = 5;
    this.group.add(mesh);
    this.rings.push({
      mesh,
      material,
      life: options.life ?? 0.42,
      maxLife: options.life ?? 0.42,
      from: options.from ?? 0.5,
      to: options.to ?? 2.6,
      flat: true
    });
  }

  /** 爪痕弧光：在受击者身前划过。 */
  slash(position: THREE.Vector3, yaw: number, color = "#fff6dc"): void {
    const geo = new THREE.TorusGeometry(0.46, 0.036, 5, 18, Math.PI * 0.9);
    const material = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending
    });
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.copy(position);
    // 斜向的爪痕，而不是竖在头顶的圆环。
    mesh.rotation.set(0.2, yaw + Math.PI * 0.55, (Math.random() < 0.5 ? -1 : 1) * (0.7 + Math.random() * 0.5));
    mesh.scale.setScalar(0.65);
    mesh.renderOrder = 8;
    this.group.add(mesh);
    this.slashes.push({ mesh, material, life: 0.24, maxLife: 0.24, from: 0.65, to: 1.35 });
  }

  /** 彩带（胜利/事件）。 */
  confetti(position: THREE.Vector3): void {
    this.burst(position, {
      colors: ["#ffd54a", "#ff7b8f", "#7fd1ff", "#9be38a", "#c8a4ff", "#ffffff"],
      count: 34,
      speed: 4.6,
      life: 1.15,
      size: 0.075,
      gravity: 5.2,
      up: 2.8,
      spread: 0.5
    });
  }

  /** 灰尘（落地、逃跑、被踹）。 */
  dust(position: THREE.Vector3, count = 8): void {
    this.burst(position, {
      colors: ["#e6dcc6", "#cbbfa7", "#f2ead7"],
      count,
      speed: 1.5,
      life: 0.55,
      size: 0.085,
      gravity: 0.8,
      up: 0.4,
      spread: 0.35
    });
  }

  /** 泡泡（口香糖）。 */
  bubbles(position: THREE.Vector3, colors = ["#ffd3e8", "#ffffff", "#ffb7d9"]): void {
    this.burst(position, {
      colors,
      count: 10,
      speed: 1.2,
      life: 0.7,
      size: 0.055,
      gravity: -1.4,
      up: 0.8,
      spread: 0.2
    });
  }

  clear(): void {
    for (const item of this.floats) {
      this.group.remove(item.sprite);
      item.material.dispose();
    }
    this.floats.length = 0;
    for (const item of this.particles) {
      this.group.remove(item.mesh);
      item.material.dispose();
    }
    this.particles.length = 0;
    for (const item of this.rings) {
      this.group.remove(item.mesh);
      item.material.dispose();
    }
    this.rings.length = 0;
    for (const item of this.slashes) {
      this.group.remove(item.mesh);
      item.mesh.geometry.dispose();
      item.material.dispose();
    }
    this.slashes.length = 0;
  }

  update(dt: number): void {
    this.time += dt;
    // 飘字：弹出 → 上浮 → 淡出。
    for (let i = this.floats.length - 1; i >= 0; i--) {
      const item = this.floats[i];
      item.life -= dt;
      if (item.life <= 0) {
        this.group.remove(item.sprite);
        item.material.dispose();
        this.floats.splice(i, 1);
        continue;
      }
      const p = 1 - item.life / item.maxLife;
      const pop = p < 0.16 ? 0.55 + (p / 0.16) * 0.62 : 1.17 - Math.min(1, (p - 0.16) / 0.2) * 0.17;
      const fade = p < 0.68 ? 1 : 1 - (p - 0.68) / 0.32;
      item.sprite.position.y += item.vy * dt;
      item.sprite.position.x += item.drift * dt;
      item.sprite.scale.set(item.baseSize * item.aspect * pop, item.baseSize * pop, 1);
      item.material.opacity = Math.max(0, fade);
      item.material.rotation = Math.sin(item.sway + p * 4) * 0.06;
    }
    // 粒子。
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const item = this.particles[i];
      item.life -= dt;
      if (item.life <= 0) {
        this.group.remove(item.mesh);
        item.material.dispose();
        this.particles.splice(i, 1);
        continue;
      }
      item.vel.y -= item.gravity * dt;
      item.vel.multiplyScalar(Math.max(0, 1 - item.drag * dt));
      item.mesh.position.addScaledVector(item.vel, dt);
      if (item.mesh.position.y < 0.04) {
        item.mesh.position.y = 0.04;
        item.vel.y = Math.abs(item.vel.y) * 0.28;
        item.vel.x *= 0.7;
        item.vel.z *= 0.7;
      }
      item.mesh.rotation.x += item.spin.x * dt;
      item.mesh.rotation.y += item.spin.y * dt;
      item.mesh.rotation.z += item.spin.z * dt;
      const ratio = item.life / item.maxLife;
      item.material.opacity = Math.max(0, Math.min(1, ratio * 1.7));
      item.mesh.scale.setScalar(item.baseScale * (0.45 + ratio * 0.75));
    }
    // 冲击环。
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const item = this.rings[i];
      item.life -= dt;
      if (item.life <= 0) {
        this.group.remove(item.mesh);
        item.material.dispose();
        this.rings.splice(i, 1);
        continue;
      }
      const p = 1 - item.life / item.maxLife;
      const ease = 1 - Math.pow(1 - p, 2.2);
      item.mesh.scale.setScalar(item.from + (item.to - item.from) * ease);
      item.material.opacity = (1 - p) * 0.9;
    }
    // 爪痕。
    for (let i = this.slashes.length - 1; i >= 0; i--) {
      const item = this.slashes[i];
      item.life -= dt;
      if (item.life <= 0) {
        this.group.remove(item.mesh);
        item.mesh.geometry.dispose();
        item.material.dispose();
        this.slashes.splice(i, 1);
        continue;
      }
      const p = 1 - item.life / item.maxLife;
      item.mesh.scale.setScalar(item.from + (item.to - item.from) * p);
      item.material.opacity = 1 - p;
      item.mesh.rotation.z += dt * 5;
    }
  }
}
