import * as THREE from "three";
import { CatModel } from "./models";

export interface BoxCollider {
  kind: "box";
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  label?: string;
}

export interface CircleCollider {
  kind: "circle";
  x: number;
  z: number;
  r: number;
  label?: string;
}

export type Collider = BoxCollider | CircleCollider;

export type InteractableKind = "food" | "water" | "bed" | "litter" | "rest" | "notice";

export interface LifeEffects {
  hunger?: number;
  water?: number;
  energy?: number;
  mood?: number;
  needLitter?: number;
  face?: number;
}

export interface Interactable {
  id: string;
  kind: InteractableKind;
  label: string;
  hint?: string;
  position: THREE.Vector3;
  radius: number;
  duration: number;
  effects: LifeEffects;
  toast: string;
  dynamic?: boolean;
  ttl?: number;
  remainingUses?: number;
  mesh?: THREE.Object3D;
  cooldownUntil?: number;
  noticeText?: string;
}

export interface BuildingMapRect {
  x: number;
  z: number;
  w: number;
  d: number;
  color: string;
}

function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeCanvasTexture(width: number, height: number, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas is not available");
  draw(ctx, width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function hexToCss(hex: string, lighten = 0): string {
  const c = new THREE.Color(hex);
  if (lighten > 0) c.lerp(new THREE.Color("#ffffff"), lighten);
  return "#" + c.getHexString();
}

function facadeTexture(base: string, floors: number, columns: number, seed: number): THREE.CanvasTexture {
  const rng = seeded(seed);
  return makeCanvasTexture(384, 768, (ctx, w, h) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    // 墙面斑驳感：低对比度长条色块，远看像老旧小区的水渍与补漆。
    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = rng() > 0.5 ? "rgba(255,255,255,0.035)" : "rgba(60,40,25,0.035)";
      ctx.fillRect(rng() * w, rng() * h, 18 + rng() * 50, 40 + rng() * 130);
    }

    const side = 22;
    const floorH = (h - 10) / floors;
    const cellW = (w - side * 2) / columns;
    ctx.fillStyle = "rgba(80,54,37,0.18)";
    for (let f = 1; f < floors; f++) {
      ctx.fillRect(0, h - f * floorH, w, 3);
    }

    for (let f = 0; f < floors; f++) {
      const yTop = h - (f + 1) * floorH;
      for (let c = 0; c < columns; c++) {
        const x = side + c * cellW + cellW * 0.22;
        const ww = cellW * 0.56;
        const wh = floorH * 0.5;
        const wy = yTop + floorH * 0.22;
        ctx.fillStyle = "rgba(255,247,225,0.55)";
        ctx.fillRect(x - 4, wy - 4, ww + 8, wh + 8);
        const lit = rng() < 0.2;
        const g = ctx.createLinearGradient(x, wy, x + ww, wy + wh);
        if (lit) {
          g.addColorStop(0, "#ffe7a8");
          g.addColorStop(1, "#f4c978");
        } else {
          g.addColorStop(0, "#6f93a8");
          g.addColorStop(0.55, "#43677b");
          g.addColorStop(1, "#2f4a5d");
        }
        ctx.fillStyle = g;
        ctx.fillRect(x, wy, ww, wh);
        ctx.strokeStyle = "rgba(255,248,230,0.75)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + ww / 2, wy);
        ctx.lineTo(x + ww / 2, wy + wh);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, wy + wh * 0.55);
        ctx.lineTo(x + ww, wy + wh * 0.55);
        ctx.stroke();
        if (rng() < 0.42) {
          ctx.fillStyle = "rgba(240,237,225,0.75)";
          ctx.fillRect(x - 3, wy + wh + 4, ww + 6, 4);
          ctx.strokeStyle = "rgba(70,70,70,0.6)";
          ctx.lineWidth = 2;
          for (let i = 0; i < 5; i++) {
            const bx = x - 3 + ((ww + 6) / 4) * i;
            ctx.beginPath();
            ctx.moveTo(bx, wy + wh + 4);
            ctx.lineTo(bx, wy + wh + 26);
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.moveTo(x - 3, wy + wh + 26);
          ctx.lineTo(x + ww + 3, wy + wh + 26);
          ctx.stroke();
          // 晾晒的被子 / 衣服。
          ctx.fillStyle = ["#e6a4a4", "#91b8d5", "#efd58f", "#a9c9a1"][Math.floor(rng() * 4)];
          ctx.fillRect(x + ww * 0.2, wy + wh + 6, ww * 0.3, wh * 0.35);
        }
        if (rng() < 0.28) {
          ctx.fillStyle = "#dedbd1";
          ctx.fillRect(x + ww - 16, wy + wh - 6, 17, 12);
          ctx.fillStyle = "#b8b3a7";
          ctx.fillRect(x + ww - 12, wy + wh - 3, 9, 6);
        }
      }
    }
    // 顶部女儿墙。
    ctx.fillStyle = "rgba(255,248,232,0.2)";
    ctx.fillRect(0, 0, w, 8);
  });
}

function textTexture(text: string, options: { width?: number; height?: number; bg?: string; color?: string; font?: string; border?: string } = {}): {
  texture: THREE.CanvasTexture;
  aspect: number;
} {
  const width = options.width ?? 512;
  const height = options.height ?? 180;
  const texture = makeCanvasTexture(width, height, (ctx, w, h) => {
    ctx.fillStyle = options.bg ?? "#f5e6c7";
    ctx.fillRect(0, 0, w, h);
    if (options.border) {
      ctx.strokeStyle = options.border;
      ctx.lineWidth = 10;
      ctx.strokeRect(6, 6, w - 12, h - 12);
    }
    ctx.fillStyle = options.color ?? "#3c2c21";
    ctx.font = options.font ?? `900 ${Math.floor(h * 0.6)}px "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, w / 2, h / 2 + 3);
  });
  return { texture, aspect: width / height };
}

/**
 * 双面都「正着读」的招牌：前后各一张正面贴图，中间夹一块边框厚度。
 * （旧版用 DoubleSide 单面片，从背面看字是镜像的。）
 */
function signMesh(text: string, width: number, options: Parameters<typeof textTexture>[1] = {}): THREE.Group {
  const { texture, aspect } = textTexture(text, options);
  const height = width / aspect;
  const group = new THREE.Group();
  const geo = new THREE.PlaneGeometry(width, height);
  const backing = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.06, height + 0.06, 0.035),
    new THREE.MeshStandardMaterial({ color: options.border ?? "#3c2c21", roughness: 0.9, flatShading: true })
  );
  backing.castShadow = true;
  backing.receiveShadow = true;
  group.add(backing);
  for (const side of [1, -1]) {
    const face = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({ map: texture, roughness: 0.72, emissive: "#ffffff", emissiveMap: texture, emissiveIntensity: 0.08 })
    );
    face.position.z = side * 0.02;
    if (side === -1) face.rotation.y = Math.PI;
    face.castShadow = false;
    group.add(face);
  }
  return group;
}

function box(
  w: number,
  h: number,
  d: number,
  color: string,
  x: number,
  y: number,
  z: number,
  opts: Partial<THREE.MeshStandardMaterialParameters> = {}
): THREE.Mesh {
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.9,
    metalness: 0,
    flatShading: true,
    ...opts
  });
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function lowCylinder(
  top: number,
  bottom: number,
  height: number,
  segments: number,
  color: string,
  x: number,
  y: number,
  z: number,
  opts: Partial<THREE.MeshStandardMaterialParameters> = {}
): THREE.Mesh {
  const m = new THREE.Mesh(
    new THREE.CylinderGeometry(top, bottom, height, segments, 1, false),
    new THREE.MeshStandardMaterial({ color, roughness: 0.92, flatShading: true, ...opts })
  );
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

interface ApartmentSpec {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  floors: number;
  color: string;
  rot?: number;
  label: string;
  seed: number;
}

interface TreeSpec {
  x: number;
  z: number;
  scale?: number;
  color?: string;
}

export class World {
  readonly scene: THREE.Scene;
  readonly interactables: Interactable[] = [];
  readonly colliders: Collider[] = [];
  readonly spawnPoint = new THREE.Vector3(0, 0, 36.5);
  readonly vanRoof = new THREE.Vector3(38, 2.45, 29.8);
  readonly mapBuildings: BuildingMapRect[] = [];
  readonly mapTrees: { x: number; z: number; r: number }[] = [];
  readonly bounds = 85.5;

  readonly sun: THREE.DirectionalLight;
  private readonly highlightRing: THREE.Mesh;
  private readonly highlightMat: THREE.MeshBasicMaterial;
  private readonly swaying: { group: THREE.Object3D; phase: number; amp: number }[] = [];
  private readonly clouds: { group: THREE.Group; speed: number; phase: number }[] = [];
  private readonly waterMeshes: { mesh: THREE.Object3D; baseY: number }[] = [];
  private readonly dynamicGroup = new THREE.Group();
  private readonly birds: { group: THREE.Group; wingL: THREE.Mesh; wingR: THREE.Mesh; radius: number; height: number; speed: number; angle: number; flap: number }[] = [];
  private readonly leaves: { mesh: THREE.Mesh; cx: number; cz: number; r: number; phase: number; speed: number; fall: number; spin: number }[] = [];
  private readonly butterflies: { group: THREE.Group; wingL: THREE.Mesh; wingR: THREE.Mesh; cx: number; cz: number; r: number; phase: number; speed: number }[] = [];
  private readonly swingingProps: { group: THREE.Group; phase: number; amp: number }[] = [];
  private time = 0;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    // 类魂（souls-like）黄昏：冷雾 + 低角度余晖与长影，但保留足够可视度。
    scene.background = new THREE.Color("#1c2430");
    scene.fog = new THREE.Fog("#3a4352", 95, 230);

    scene.add(new THREE.HemisphereLight("#a9bad6", "#5a5246", 0.95));
    const sun = new THREE.DirectionalLight("#ffd6a0", 2.6);
    sun.position.set(55, 70, 42);
    // 冷色补光：让背光面的猫、楼和树荫保留体积感，不糊成一团黑。
    const fill = new THREE.DirectionalLight("#8aa3d0", 0.38);
    fill.position.set(-45, 30, -32);
    scene.add(fill);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -92;
    sun.shadow.camera.right = 92;
    sun.shadow.camera.top = 92;
    sun.shadow.camera.bottom = -92;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 220;
    sun.shadow.bias = -0.0002;
    sun.shadow.normalBias = 0.035;
    scene.add(sun, sun.target);
    sun.target.position.set(0, 0, 0);
    this.sun = sun;

    this.buildSky();
    this.buildGround();
    this.buildBoundary();
    this.buildPlaza();
    this.buildBuildings();
    this.buildMarket();
    this.buildBasketballCourt();
    this.buildProps();
    this.buildInteractables();
    this.buildSkyline();
    this.buildClouds();
    this.buildBirds();
    this.buildFlowerLife();
    this.buildGrassTufts();
    this.buildFlowerPatches();
    scene.add(this.dynamicGroup);

    const ringGeo = new THREE.RingGeometry(0.68, 0.84, 28);
    this.highlightMat = new THREE.MeshBasicMaterial({
      color: "#ffe15a",
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this.highlightRing = new THREE.Mesh(ringGeo, this.highlightMat);
    this.highlightRing.rotation.x = -Math.PI / 2;
    this.highlightRing.position.y = 0.055;
    this.highlightRing.visible = false;
    this.highlightRing.renderOrder = 2;
    scene.add(this.highlightRing);
  }

  // ------------------------------------------------------------ 远景楼群（小区围墙外的城市剪影）

  private buildSkyline(): void {
    const rng = seeded(2207);
    const colors = ["#c9b8a6", "#d6c3ae", "#bcae9e", "#c2b6a4", "#d2bfa4", "#b9c0ba", "#cdb6a0"];
    for (let i = 0; i < 36; i++) {
      const angle = (i / 36) * Math.PI * 2 + (rng() - 0.5) * 0.09;
      const radius = 122 + rng() * 34;
      const w = 11 + rng() * 12;
      const d = 9 + rng() * 6;
      const h = 13 + rng() * 24;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const building = box(w, h, d, colors[i % colors.length], x, h / 2, z, { roughness: 1 });
      building.rotation.y = -angle + Math.PI / 2;
      building.castShadow = false;
      building.receiveShadow = false;
      this.scene.add(building);
      // 屋顶小水箱剪影。
      if (rng() < 0.5) {
        const tank = box(w * 0.22, 1.8, d * 0.36, "#9aa1a3", x, h + 0.9, z, { roughness: 0.95 });
        tank.rotation.y = building.rotation.y;
        tank.castShadow = false;
        tank.receiveShadow = false;
        this.scene.add(tank);
      }
    }
  }

  // ------------------------------------------------------------ sky

  private buildSky(): void {
    // 渐变天空穹顶：铁灰夜空 → 余烬色地平线。
    const skyTex = makeCanvasTexture(32, 512, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#18213a");
      g.addColorStop(0.42, "#2a3654");
      g.addColorStop(0.62, "#535b72");
      g.addColorStop(0.74, "#96775f");
      g.addColorStop(1, "#c79a68");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(310, 24, 18),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false, depthWrite: false })
    );
    dome.renderOrder = -10;
    this.scene.add(dome);

    // 太阳：圆盘 + 柔光晕。
    const sunPos = new THREE.Vector3(55, 70, 42).normalize().multiplyScalar(285);
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(12, 28),
      new THREE.MeshBasicMaterial({ color: "#ffd2a2", fog: false })
    );
    disc.position.copy(sunPos);
    disc.lookAt(0, 0, 0);
    this.scene.add(disc);
    const haloTex = makeCanvasTexture(128, 128, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0, "rgba(255,206,150,0.95)");
      g.addColorStop(0.35, "rgba(238,164,100,0.44)");
      g.addColorStop(1, "rgba(238,164,100,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
    halo.position.copy(sunPos).multiplyScalar(0.99);
    halo.scale.setScalar(120);
    this.scene.add(halo);
  }

  // ------------------------------------------------------------ ground

  private buildGround(): void {
    // 草地细节贴图：大块深浅起伏 + 细碎草叶 + 零星小花，远看不再是一整块平涂绿。
    const grassTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
      ctx.fillStyle = "#7ba464";
      ctx.fillRect(0, 0, w, h);
      const rng = seeded(1337);
      for (let i = 0; i < 64; i++) {
        const x = rng() * w;
        const y = rng() * h;
        const r = 30 + rng() * 70;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, rng() > 0.5 ? "rgba(154,190,112,0.34)" : "rgba(84,122,68,0.36)");
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < 1700; i++) {
        ctx.fillStyle = rng() > 0.5 ? "rgba(62,102,52,0.34)" : "rgba(170,200,120,0.3)";
        ctx.fillRect(rng() * w, rng() * h, 1 + rng() * 2, 2 + rng() * 4);
      }
      for (let i = 0; i < 46; i++) {
        ctx.fillStyle = ["#f3e08a", "#ffffff", "#f4b8cf"][i % 3];
        ctx.beginPath();
        ctx.arc(rng() * w, rng() * h, 1.5 + rng() * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    grassTex.wrapS = THREE.RepeatWrapping;
    grassTex.wrapT = THREE.RepeatWrapping;
    grassTex.repeat.set(14, 14);
    grassTex.anisotropy = 8;
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(210, 210, 1, 1),
      new THREE.MeshStandardMaterial({ map: grassTex, color: "#ffffff", roughness: 1 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.scene.add(ground);

    // 主路：南门 → 广场 → 住宅楼。
    const roads: [number, number, number, number, string][] = [
      [0, 48, 6.5, 78, "#737675"],
      [0, -25, 6.5, 82, "#777a78"],
      [-30, 34.5, 27, 3.6, "#d7c6a5"],
      [14, 10, 25, 2.4, "#d9caac"],
      [-28, 29.5, 26, 1.8, "#d3c2a1"],
      [0, 30, 2.8, 6, "#d6c6a8"]
    ];
    for (const [x, z, w, d, color] of roads) {
      const road = box(w, 0.025, d, color, x, 0.012, z, { roughness: 1 });
      road.castShadow = false;
      this.scene.add(road);
    }

    // 南门主路的路缘石与中线虚线。
    for (const side of [-1, 1]) {
      const curb = box(0.34, 0.11, 60, "#cfc9bb", side * 3.43, 0.055, 56.5, { roughness: 0.95 });
      curb.castShadow = false;
      this.scene.add(curb);
    }
    for (let z = 28; z <= 84; z += 4.2) {
      const dash = box(0.14, 0.02, 2.0, "#ece7db", 0, 0.045, z, { roughness: 0.9 });
      dash.castShadow = false;
      this.scene.add(dash);
    }

    // 斑马线与井盖。
    for (let i = 0; i < 6; i++) {
      const stripe = box(0.52, 0.015, 3.2, "#e7e3d8", -2.4 + i * 0.96, 0.03, 72, { roughness: 0.9 });
      stripe.castShadow = false;
      this.scene.add(stripe);
    }
    for (const [x, z] of [[2.6, 45], [-2.5, 58]] as const) {
      const cover = lowCylinder(0.45, 0.45, 0.025, 12, "#545858", x, 0.03, z);
      cover.castShadow = false;
      this.scene.add(cover);
    }
  }

  private buildBoundary(): void {
    const hedgeMat = new THREE.MeshStandardMaterial({ color: "#4f7f45", roughness: 1, flatShading: true });
    const makeHedge = (w: number, d: number, x: number, z: number): void => {
      const h = new THREE.Mesh(new THREE.BoxGeometry(w, 1.5, d), hedgeMat);
      h.position.set(x, 0.75, z);
      h.castShadow = true;
      h.receiveShadow = true;
      this.scene.add(h);
    };
    makeHedge(174, 1.2, 0, -87.3);
    makeHedge(1.2, 174, -87.3, 0);
    makeHedge(1.2, 174, 87.3, 0);
    makeHedge(80, 1.2, -47, 87.3);
    makeHedge(80, 1.2, 47, 87.3);

    // 南门内侧的石墩（挡车用，也防止玩家从门缝直接贴边）。
    for (const x of [-4.6, 4.6]) {
      this.scene.add(lowCylinder(0.28, 0.34, 0.55, 10, "#c9c2b4", x, 0.275, 80.2));
      const ball = new THREE.Mesh(
        new THREE.SphereGeometry(0.3, 12, 10),
        new THREE.MeshStandardMaterial({ color: "#d6cfc2", roughness: 0.95, flatShading: true })
      );
      ball.position.set(x, 0.72, 80.2);
      ball.castShadow = true;
      this.scene.add(ball);
      this.colliders.push({ kind: "circle", x, z: 80.2, r: 0.36, label: "石墩" });
    }

    // 南门。
    const gate = new THREE.Group();
    gate.position.set(0, 0, 82.5);
    for (const x of [-5.7, 5.7]) {
      gate.add(box(1.1, 5.3, 1.1, "#c9b190", x, 2.65, 0));
      gate.add(box(1.5, 0.4, 1.5, "#8f7259", x, 5.4, 0));
      this.colliders.push({ kind: "box", minX: x - 0.7, maxX: x + 0.7, minZ: 81.7, maxZ: 83.3, label: "南门柱" });
    }
    const sign = signMesh("幸福花园", 8.4, {
      width: 640,
      height: 160,
      bg: "#8f3b30",
      color: "#ffe3a0",
      border: "#e0b367",
      font: '900 96px "STKaiti", "KaiTi", "Microsoft YaHei", sans-serif'
    });
    sign.position.set(0, 5.0, 0.58);
    gate.add(sign);
    gate.add(box(10.6, 0.28, 0.6, "#755b47", 0, 5.45, 0));
    this.scene.add(gate);
  }

  // ------------------------------------------------------------ plaza

  private buildPlaza(): void {
    // 广场铺装：错缝暖色地砖贴图（每块砖有轻微色差与斑点）。
    const pavingTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
      const rng = seeded(2077);
      ctx.fillStyle = "#cdb997";
      ctx.fillRect(0, 0, w, h);
      const rows = 8;
      const cols = 4;
      const bh = h / rows;
      const bw = w / cols;
      for (let r = 0; r < rows; r++) {
        const offset = (r % 2) * bw * 0.5;
        for (let c = -1; c <= cols; c++) {
          const x = c * bw + offset;
          const shade = 0.9 + rng() * 0.18;
          const base = new THREE.Color("#d8c6a5").multiplyScalar(shade);
          ctx.fillStyle = "#" + base.getHexString();
          ctx.fillRect(x + 1.5, r * bh + 1.5, bw - 3, bh - 3);
          ctx.fillStyle = "rgba(120,100,75,0.13)";
          for (let k = 0; k < 5; k++) {
            ctx.fillRect(x + rng() * bw, r * bh + rng() * bh, 4 + rng() * 10, 2 + rng() * 4);
          }
        }
      }
      ctx.strokeStyle = "rgba(120,104,82,0.32)";
      ctx.lineWidth = 2;
      for (let r = 0; r <= rows; r++) {
        ctx.beginPath();
        ctx.moveTo(0, r * bh);
        ctx.lineTo(w, r * bh);
        ctx.stroke();
      }
    });
    pavingTex.wrapS = THREE.RepeatWrapping;
    pavingTex.wrapT = THREE.RepeatWrapping;
    pavingTex.repeat.set(6, 6);
    const plaza = new THREE.Mesh(
      new THREE.CircleGeometry(17, 40),
      new THREE.MeshStandardMaterial({ map: pavingTex, color: "#ffffff", roughness: 1 })
    );
    plaza.rotation.x = -Math.PI / 2;
    plaza.position.set(0, 0.025, 8);
    plaza.receiveShadow = true;
    this.scene.add(plaza);
    const border = new THREE.Mesh(
      new THREE.RingGeometry(17.1, 17.7, 40),
      new THREE.MeshStandardMaterial({ color: "#b49c7c", roughness: 1 })
    );
    border.rotation.x = -Math.PI / 2;
    border.position.set(0, 0.03, 8);
    this.scene.add(border);

    // 榕树：多根气生根 + 低多边形树冠。
    const banyan = new THREE.Group();
    banyan.position.set(-10, 0, 4);
    const bark = new THREE.MeshStandardMaterial({ color: "#6b4c35", roughness: 1, flatShading: true });
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.15, 6.5, 9), bark);
    trunk.position.y = 3.25;
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    banyan.add(trunk);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.5;
      const root = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.25, 3.4 + (i % 2) * 0.7, 6), bark);
      root.position.set(Math.cos(a) * 1.1, 1.7, Math.sin(a) * 1.1);
      root.rotation.z = Math.cos(a) * 0.18;
      root.rotation.x = Math.sin(a) * 0.18;
      root.castShadow = true;
      banyan.add(root);
    }
    const canopy = new THREE.Group();
    canopy.position.y = 7.1;
    const greens = ["#4d7e3e", "#598c47", "#3f7037"];
    const blobs: [number, number, number, number, string][] = [
      [0, 0.2, 0, 3.4, greens[0]],
      [-3.0, 0.1, 0.3, 2.6, greens[1]],
      [3.1, 0.2, -0.2, 2.7, greens[2]],
      [0.5, 1.3, 2.4, 2.3, greens[1]],
      [-0.4, 1.0, -2.5, 2.5, greens[2]],
      [2.0, -0.2, 2.1, 2.0, greens[0]]
    ];
    for (const [x, y, z, r, c] of blobs) {
      const blob = new THREE.Mesh(
        new THREE.IcosahedronGeometry(r, 1),
        new THREE.MeshStandardMaterial({ color: c, roughness: 1, flatShading: true })
      );
      blob.position.set(x, y, z);
      blob.scale.y = 0.72;
      blob.castShadow = true;
      blob.receiveShadow = true;
      canopy.add(blob);
    }
    banyan.add(canopy);
    this.scene.add(banyan);
    this.swaying.push({ group: canopy, phase: 0.2, amp: 0.018 });
    this.colliders.push({ kind: "circle", x: -10, z: 4, r: 1.55, label: "大榕树" });
    this.mapTrees.push({ x: -10, z: 4, r: 4.2 });

    // 广场长椅。
    this.addBench(-16, 11.5, Math.PI / 2, "长椅");
    this.addBench(-3.3, 13.3, -0.4, "长椅");
    this.addBench(7.0, 2.2, Math.PI + 0.2, "长椅");
    this.addBench(37.5, 23.0, -Math.PI / 2, "长椅");

    // 花坛。
    this.addFlowerbed(-32, 48, 2.4);
    this.addFlowerbed(9, 24, 1.5);

    // 广场舞音响（装饰）：大妈们的快乐源泉。
    const speaker = new THREE.Group();
    speaker.position.set(5.2, 0, 16.4);
    speaker.rotation.y = -0.5;
    speaker.add(box(0.78, 0.95, 0.44, "#24292e", 0, 0.52, 0, { roughness: 0.55, flatShading: true }));
    for (const [sx, sy, r] of [
      [-0.18, 0.38, 0.15],
      [0.18, 0.38, 0.15],
      [-0.18, 0.72, 0.09],
      [0.18, 0.72, 0.09]
    ] as const) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.025, 6, 14),
        new THREE.MeshStandardMaterial({ color: "#565e66", roughness: 0.5, metalness: 0.25, flatShading: true })
      );
      ring.position.set(sx, sy, 0.23);
      speaker.add(ring);
      const cone = new THREE.Mesh(
        new THREE.CircleGeometry(r * 0.82, 14),
        new THREE.MeshStandardMaterial({ color: "#3b4147", roughness: 0.6 })
      );
      cone.position.set(sx, sy, 0.238);
      speaker.add(cone);
    }
    const handle = new THREE.Mesh(
      new THREE.TorusGeometry(0.2, 0.028, 6, 14, Math.PI),
      new THREE.MeshStandardMaterial({ color: "#3a3f44", roughness: 0.6 })
    );
    handle.position.set(0, 1.0, 0);
    speaker.add(handle);
    speaker.add(box(0.14, 0.035, 0.02, "#ff5a3c", 0.25, 0.92, 0.226, { emissive: "#ff3a22", emissiveIntensity: 0.7 }));
    const antenna = lowCylinder(0.012, 0.015, 0.75, 5, "#9aa1a8", -0.28, 1.35, -0.05);
    speaker.add(antenna);
    speaker.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.castShadow = true;
        m.receiveShadow = true;
      }
    });
    this.scene.add(speaker);
    this.colliders.push({ kind: "circle", x: 5.2, z: 16.4, r: 0.45, label: "广场音响" });
  }

  private addBench(x: number, z: number, rot: number, _label: string): void {
    const bench = new THREE.Group();
    bench.position.set(x, 0, z);
    bench.rotation.y = rot;
    const wood = new THREE.MeshStandardMaterial({ color: "#8a5e3c", roughness: 0.9, flatShading: true });
    const iron = new THREE.MeshStandardMaterial({ color: "#3e4448", roughness: 0.7, metalness: 0.15, flatShading: true });
    bench.add(
      (() => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.12, 0.58), wood);
        m.position.set(0, 0.52, 0);
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      })()
    );
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.62, 0.12), wood);
    back.position.set(0, 0.9, -0.29);
    back.rotation.x = -0.12;
    back.castShadow = true;
    bench.add(back);
    for (const bx of [-0.75, 0.75]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.5, 0.52), iron);
      leg.position.set(bx, 0.25, 0);
      leg.castShadow = true;
      bench.add(leg);
    }
    this.scene.add(bench);
    this.colliders.push({ kind: "circle", x, z, r: 0.55, label: "长椅" });
    this.addInteractable({
      id: `bench-${x}-${z}`,
      kind: "rest",
      label: "坐长椅歇一会儿",
      position: new THREE.Vector3(x, 0, z),
      radius: 2.5,
      duration: 1.5,
      effects: { energy: 18, mood: 4 },
      toast: "你在长椅上瘫成一张猫饼，精力 +18，心情 +4。"
    });
  }

  private addFlowerbed(x: number, z: number, r: number): void {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    const soil = new THREE.Mesh(
      new THREE.CylinderGeometry(r, r + 0.2, 0.35, 12),
      new THREE.MeshStandardMaterial({ color: "#7c5a3f", roughness: 1, flatShading: true })
    );
    soil.position.y = 0.17;
    soil.receiveShadow = true;
    group.add(soil);
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.14, 5, 14),
      new THREE.MeshStandardMaterial({ color: "#c8b49b", roughness: 1, flatShading: true })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.34;
    group.add(rim);
    const rng = seeded(Math.floor(x * 19 + z * 7));
    for (let i = 0; i < 12; i++) {
      const a = rng() * Math.PI * 2;
      const rr = rng() * (r - 0.35);
      const flower = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.12 + rng() * 0.08, 0),
        new THREE.MeshStandardMaterial({
          color: ["#f3b8cf", "#f5dc6c", "#f5f0e6", "#e98282"][Math.floor(rng() * 4)],
          roughness: 0.85,
          flatShading: true
        })
      );
      flower.position.set(Math.cos(a) * rr, 0.5, Math.sin(a) * rr);
      group.add(flower);
    }
    this.scene.add(group);
    this.colliders.push({ kind: "circle", x, z, r: r - 0.1, label: "花坛" });
  }

  // ------------------------------------------------------------ buildings

  private buildBuildings(): void {
    const specs: ApartmentSpec[] = [
      { x: -56, z: -64, w: 22, d: 11, h: 18, floors: 6, color: "#d99c83", label: "1号楼", seed: 11 },
      { x: -30, z: -64, w: 22, d: 11, h: 21, floors: 7, color: "#e1ae8e", label: "2号楼", seed: 23 },
      { x: -4, z: -65, w: 22, d: 11, h: 15, floors: 5, color: "#e2cf9c", label: "3号楼", seed: 37 },
      { x: 22, z: -64, w: 20, d: 11, h: 18, floors: 6, color: "#cf927a", label: "4号楼", seed: 41 },
      { x: 47, z: -64, w: 18, d: 11, h: 22, floors: 7, color: "#d9c0a6", label: "5号楼", seed: 53 },
      { x: -66, z: -28, w: 12, d: 20, h: 18, floors: 6, color: "#dca68e", label: "6号楼", rot: Math.PI / 2, seed: 67 },
      { x: -66, z: 2, w: 12, d: 20, h: 15, floors: 5, color: "#dec39d", label: "7号楼", rot: Math.PI / 2, seed: 71 },
      { x: 66, z: -24, w: 12, d: 20, h: 19, floors: 6, color: "#d9a68b", label: "8号楼", rot: -Math.PI / 2, seed: 83 },
      { x: 66, z: 8, w: 12, d: 18, h: 15, floors: 5, color: "#e0c9a6", label: "9号楼", rot: -Math.PI / 2, seed: 97 }
    ];
    for (const spec of specs) this.addApartment(spec);
  }

  private addApartment(spec: ApartmentSpec): void {
    const { x, z, w, d, h, floors, color, label, seed } = spec;
    const rot = spec.rot ?? 0;
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.rotation.y = rot;

    const frontCols = Math.max(3, Math.round(w / 3.1));
    const sideCols = Math.max(2, Math.round(d / 3.1));
    const frontTex = facadeTexture(color, floors, frontCols, seed);
    const sideTex = facadeTexture(hexToCss(color, 0.04), floors, sideCols, seed + 17);
    const frontMat = new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.95 });
    const sideMat = new THREE.MeshStandardMaterial({ map: sideTex, roughness: 0.95 });
    const roofMat = new THREE.MeshStandardMaterial({ color: hexToCss(color, -0.35), roughness: 0.95 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [sideMat, sideMat, roofMat, roofMat, frontMat, frontMat]);
    body.position.y = h / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    // 前立面两根落水管。
    for (const px of [-w / 2 + 0.3, w / 2 - 0.3]) {
      group.add(lowCylinder(0.07, 0.08, h - 0.5, 6, "#b6a898", px, (h - 0.5) / 2 + 0.1, d / 2 + 0.13));
    }

    // 屋顶女儿墙 + 水箱。
    group.add(box(w + 0.5, 0.35, d + 0.5, hexToCss(color, 0.25), 0, h + 0.17, 0));
    group.add(box(1.4, 1.1, 1.4, "#9ca2a4", w * 0.18, h + 0.85, -d * 0.15));

    // 老小区天际线：屋顶太阳能热水器 + 天线。
    const roofRng = seeded(seed + 41);
    for (let i = 0; i < 2; i++) {
      const sx = (roofRng() * 2 - 1) * (w * 0.3);
      const sz = (roofRng() * 2 - 1) * (d * 0.18);
      const heater = new THREE.Group();
      heater.position.set(sx, h + 0.42, sz);
      heater.rotation.y = roofRng() * Math.PI * 2;
      const panel = box(1.9, 0.07, 1.35, "#284d72", 0, 0.1, 0.1, { roughness: 0.45, metalness: 0.25 });
      panel.rotation.x = -0.62;
      const tank = lowCylinder(0.26, 0.26, 1.8, 10, "#cfd3d2", 0, 0.72, -0.45, { metalness: 0.25, roughness: 0.45 });
      tank.rotation.z = Math.PI / 2;
      heater.add(panel, tank);
      for (const lx of [-0.75, 0.75]) {
        for (const lz of [-0.5, 0.5]) heater.add(box(0.06, 0.6, 0.06, "#7b8388", lx, 0.0, lz));
      }
      group.add(heater);
    }
    const antenna = new THREE.Group();
    antenna.position.set(-w * 0.32, h + 0.3, d * 0.12);
    antenna.add(lowCylinder(0.025, 0.035, 3.2, 6, "#4b5156", 0, 1.6, 0));
    for (let i = 0; i < 3; i++) antenna.add(box(0.9 - i * 0.2, 0.04, 0.04, "#4b5156", 0, 1.4 + i * 0.5, 0));
    group.add(antenna);

    const floorH = h / floors;
    const balconyRng = seeded(seed + 5);
    // 只在前立面做几何阳台，窗格纹理给四面的窗户。
    for (let f = 1; f < floors; f++) {
      const count = Math.max(1, Math.floor(frontCols / 2));
      for (let i = 0; i < count; i++) {
        if (balconyRng() < 0.25) continue;
        const bx = -w / 2 + (w / (count + 1)) * (i + 1) + (balconyRng() - 0.5) * 0.8;
        const by = f * floorH + 0.35;
        const balcony = new THREE.Group();
        balcony.position.set(bx, by, d / 2 + 0.3);
        const slab = box(1.9, 0.13, 0.75, hexToCss(color, 0.2), 0, 0, 0.12);
        balcony.add(slab);
        const railColor = "#d8d4c8";
        const rail = box(1.9, 0.08, 0.06, railColor, 0, 0.78, 0.47);
        const railL = box(0.06, 0.78, 0.06, railColor, -0.92, 0.39, 0.47);
        const railR = box(0.06, 0.78, 0.06, railColor, 0.92, 0.39, 0.47);
        const railSideL = box(0.06, 0.78, 0.66, railColor, -0.93, 0.39, 0.16);
        const railSideR = box(0.06, 0.78, 0.66, railColor, 0.93, 0.39, 0.16);
        balcony.add(rail, railL, railR, railSideL, railSideR);

        // 阳台生活气：晾着的衣服 / 花盆。
        const propRoll = balconyRng();
        if (propRoll < 0.42) {
          const clothColors = ["#e6a4a4", "#91b8d5", "#efd58f", "#a9c9a1", "#f5f2ea"];
          const clothCount = propRoll < 0.2 ? 2 : 1;
          for (let k = 0; k < clothCount; k++) {
            const cw = 0.4 + balconyRng() * 0.18;
            const ch = 0.5 + balconyRng() * 0.28;
            const cloth = box(
              cw,
              ch,
              0.035,
              clothColors[Math.floor(balconyRng() * clothColors.length)],
              -0.42 + k * 0.78 + balconyRng() * 0.12,
              0.86 - ch / 2,
              0.52
            );
            cloth.castShadow = false;
            balcony.add(cloth);
          }
        } else if (propRoll < 0.64) {
          const pot = new THREE.Group();
          pot.position.set(-0.5 + balconyRng() * 1.0, 0.07, 0.24);
          pot.add(lowCylinder(0.13, 0.1, 0.2, 8, "#b96a4a", 0, 0.1, 0));
          const leaves = new THREE.Mesh(
            new THREE.IcosahedronGeometry(0.2, 1),
            new THREE.MeshStandardMaterial({ color: balconyRng() > 0.5 ? "#4f8140" : "#5e9147", roughness: 1, flatShading: true })
          );
          leaves.position.y = 0.32;
          leaves.castShadow = true;
          pot.add(leaves);
          balcony.add(pot);
        }
        group.add(balcony);
      }
    }

    // 外墙空调机：错落地挂在前立面，让楼不只像贴了窗户图的盒子。
    const acRng = seeded(seed + 71);
    for (let f = 0; f < floors; f++) {
      for (let c = 0; c < frontCols; c++) {
        if (acRng() < 0.62) continue;
        const ax = -w / 2 + ((c + 0.5) / frontCols) * w + (acRng() > 0.5 ? 0.95 : -0.95);
        if (Math.abs(ax) > w / 2 - 0.45) continue;
        const ay = f * floorH + floorH * 0.48;
        group.add(box(0.62, 0.42, 0.3, "#dcddd8", ax, ay, d / 2 + 0.17, { roughness: 0.7 }));
        group.add(box(0.46, 0.26, 0.02, "#9aa1a4", ax, ay, d / 2 + 0.33, { roughness: 0.8 }));
      }
    }

    // 单元门 + 雨棚 + 门牌。
    group.add(box(1.55, 2.25, 0.18, "#5c4636", 0, 1.12, d / 2 + 0.08));
    group.add(box(2.0, 0.16, 1.1, "#9c8771", 0, 2.42, d / 2 + 0.45));
    const sign = signMesh(`${label} · 2单元`, 2.6, {
      width: 420,
      height: 140,
      bg: "#f1e5cc",
      color: "#7b3a2e",
      border: "#b38a58",
      font: '900 64px "Microsoft YaHei", "PingFang SC", sans-serif'
    });
    sign.position.set(0, 3.05, d / 2 + 0.08);
    group.add(sign);

    this.scene.add(group);
    const swapped = Math.abs(Math.sin(rot)) > 0.5;
    const hw = (swapped ? d : w) / 2 + 0.25;
    const hd = (swapped ? w : d) / 2 + 0.25;
    this.colliders.push({ kind: "box", minX: x - hw, maxX: x + hw, minZ: z - hd, maxZ: z + hd, label });
    this.mapBuildings.push({
      x,
      z,
      w: swapped ? d : w,
      d: swapped ? w : d,
      color
    });
  }

  // ------------------------------------------------------------ market

  private buildMarket(): void {
    const stalls: { x: number; name: string; accent: string; goods: string[]; foodLabel: string; foodHint: string; effects: LifeEffects; toast: string }[] = [
      {
        x: -36,
        name: "幸福鱼摊",
        accent: "#3f8fa3",
        goods: ["#d8e7ef", "#e88961", "#f0d37e"],
        foodLabel: "鱼摊试吃小鱼干",
        foodHint: "干饭",
        effects: { hunger: 44, mood: 4 },
        toast: "你叼走一条小鱼干，饱食 +44，心情 +4。"
      },
      {
        x: -30,
        name: "阿婆蔬菜",
        accent: "#7aa85c",
        goods: ["#77b35e", "#e9c64f", "#d96b5d"],
        foodLabel: "偷吃一口黄瓜",
        foodHint: "补水",
        effects: { hunger: 18, water: 16, mood: 2 },
        toast: "黄瓜嘎嘣脆。饱食 +18，水分 +16。"
      },
      {
        x: -24,
        name: "老面早点",
        accent: "#d48a45",
        goods: ["#f1d3a0", "#e9b36b", "#f4e6c9"],
        foodLabel: "叼一个肉包",
        foodHint: "干饭",
        effects: { hunger: 36, mood: 3 },
        toast: "肉包还热乎，饱食 +36，心情 +3。"
      },
      {
        x: -18,
        name: "幸福小卖部",
        accent: "#c4544a",
        goods: ["#d96a5b", "#5da0c2", "#ead35f"],
        foodLabel: "喝一口汽水",
        foodHint: "补水",
        effects: { water: 38, mood: 3 },
        toast: "汽水冲鼻，水分 +38，心情 +3。"
      }
    ];
    for (let i = 0; i < stalls.length; i++) {
      const stall = stalls[i];
      this.addStall(stall.x, 30.4, stall.name, stall.accent, stall.goods);
      this.addInteractable({
        id: `market-${i}`,
        kind: stall.foodLabel.includes("喝") || stall.foodLabel.includes("黄瓜") ? "water" : "food",
        label: stall.foodLabel,
        position: new THREE.Vector3(stall.x, 0, 33.2),
        radius: 2.7,
        duration: 1.25,
        effects: stall.effects,
        toast: stall.toast
      });
    }
    const marketSign = signMesh("幸福菜市场", 7.4, {
      width: 620,
      height: 130,
      bg: "#efe1c4",
      color: "#913a2e",
      border: "#2e7d65",
      font: '900 84px "STKaiti", "KaiTi", "Microsoft YaHei", sans-serif'
    });
    marketSign.position.set(-27, 4.35, 29.6);
    this.scene.add(marketSign);
    // 两端的杆子。
    for (const x of [-40.1, -13.9]) {
      const pole = lowCylinder(0.12, 0.15, 4.4, 8, "#726657", x, 2.2, 29.6);
      this.scene.add(pole);
      this.colliders.push({ kind: "circle", x, z: 29.6, r: 0.25, label: "市场立杆" });
    }
  }

  private addStall(x: number, z: number, name: string, accent: string, goods: string[]): void {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    const width = 4.1;
    const depth = 2.4;
    const wood = "#8a6144";
    group.add(box(width, 0.72, 0.9, wood, 0, 0.36, 0.62));
    group.add(box(width, 0.12, 1.05, "#d4b48c", 0, 0.8, 0.62));
    for (const px of [-width / 2 + 0.08, width / 2 - 0.08]) {
      for (const pz of [-depth / 2 + 0.08, depth / 2 - 0.08]) {
        group.add(box(0.12, 2.6, 0.12, wood, px, 1.3, pz));
      }
    }
    // 条纹雨棚。
    for (let i = 0; i < 4; i++) {
      group.add(
        box(width / 4, 0.11, 2.75, i % 2 === 0 ? accent : "#f2e6cf", -width / 2 + width / 8 + i * (width / 4), 2.72, 0.05, {
          roughness: 0.95
        })
      );
    }
    const sign = signMesh(name, width - 0.4, {
      width: 380,
      height: 110,
      bg: "#f7ecd5",
      color: "#4a3224",
      border: accent,
      font: '900 64px "Microsoft YaHei", "PingFang SC", sans-serif'
    });
    sign.position.set(0, 2.24, depth / 2 + 0.06);
    group.add(sign);
    // 台面上的货。
    for (let i = 0; i < 3; i++) {
      const crate = box(0.7, 0.26, 0.5, "#b9966e", -1.35 + i * 1.3, 0.99, 0.55);
      group.add(crate);
      for (let j = 0; j < 3; j++) {
        const item = new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.15 + (j % 2) * 0.05, 0),
          new THREE.MeshStandardMaterial({ color: goods[(i + j) % goods.length], roughness: 0.8, flatShading: true })
        );
        item.position.set(-1.55 + i * 1.3 + j * 0.2, 1.19, 0.5 + (j % 2) * 0.16);
        item.castShadow = true;
        group.add(item);
      }
    }
    // 价签小黑板。
    group.add(box(0.42, 0.5, 0.06, "#3b3530", width / 2 - 0.35, 1.3, 0.95));
    this.scene.add(group);
    this.colliders.push({ kind: "box", minX: x - width / 2, maxX: x + width / 2, minZ: z - depth / 2, maxZ: z + depth / 2, label: name });
  }

  // ------------------------------------------------------------ basketball court

  private buildBasketballCourt(): void {
    const cx = 27;
    const cz = 10;
    const court = box(14, 0.03, 22, "#c77856", cx, 0.035, cz, { roughness: 0.95 });
    court.castShadow = false;
    this.scene.add(court);
    const lineColor = "#f1e6d2";
    const lines: [number, number, number, number][] = [
      [14.3, 0.05, 0, 0.1],
      [0.1, 22.2, 7.1, 0],
      [0.1, 22.2, -7.1, 0],
      [14.3, 0.05, 0, 11.1],
      [14.3, 0.05, 0, -11.1],
      [0.1, 5.8, 7.1, 6.4],
      [0.1, 5.8, -7.1, 6.4],
      [0.1, 5.8, 7.1, -6.4],
      [0.1, 5.8, -7.1, -6.4],
      [5.8, 0.05, 4.1, 6.4],
      [5.8, 0.05, -4.1, 6.4],
      [5.8, 0.05, 4.1, -6.4],
      [5.8, 0.05, -4.1, -6.4]
    ];
    for (const [w, d, ox, oz] of lines) {
      const line = box(w, 0.02, d, lineColor, cx + ox, 0.06, cz + oz, { roughness: 0.9 });
      line.castShadow = false;
      this.scene.add(line);
    }
    const centerCircle = new THREE.Mesh(
      new THREE.RingGeometry(1.75, 1.88, 24),
      new THREE.MeshStandardMaterial({ color: lineColor, roughness: 0.9 })
    );
    centerCircle.rotation.x = -Math.PI / 2;
    centerCircle.position.set(cx, 0.061, cz);
    this.scene.add(centerCircle);
    for (const end of [-1, 1]) {
      const hoopZ = cz + end * 11.2;
      const pole = lowCylinder(0.1, 0.12, 3.2, 8, "#464c52", cx, 1.6, hoopZ);
      const arm = box(0.12, 0.12, 1.1, "#464c52", cx, 3.15, hoopZ - end * 0.45);
      pole.castShadow = true;
      this.scene.add(pole, arm);
      const board = box(1.5, 1.0, 0.08, "#f1ece2", cx, 3.25, hoopZ - end * 1.0);
      this.scene.add(board);
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.33, 0.035, 6, 14),
        new THREE.MeshStandardMaterial({ color: "#d46432", roughness: 0.5, metalness: 0.2 })
      );
      rim.position.set(cx, 2.78, hoopZ - end * 1.25);
      rim.rotation.x = Math.PI / 2;
      this.scene.add(rim);
      this.colliders.push({ kind: "circle", x: cx, z: hoopZ, r: 0.28, label: "篮球架" });
    }
    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 12, 8),
      new THREE.MeshStandardMaterial({ color: "#c96332", roughness: 0.9, flatShading: true })
    );
    ball.position.set(cx + 3.5, 0.32, cz - 3);
    ball.castShadow = true;
    this.scene.add(ball);
    // 篮球场边的记分牌（装饰）。
    const scoreboard = new THREE.Group();
    scoreboard.position.set(36, 0, 0.2);
    scoreboard.add(box(0.15, 4.5, 0.15, "#5e6061", 0, 2.25, 0));
    scoreboard.add(box(2.8, 1.3, 0.18, "#2e393f", 0, 4.15, 0));
    const boardSign = signMesh("猫王争霸赛 筹备中", 2.4, {
      width: 512,
      height: 140,
      bg: "#2e393f",
      color: "#ffd968",
      font: '900 48px "Microsoft YaHei", "PingFang SC", sans-serif'
    });
    boardSign.position.set(0, 4.15, 0.1);
    scoreboard.add(boardSign);
    this.scene.add(scoreboard);
    this.colliders.push({ kind: "circle", x: 36, z: 0.2, r: 0.3, label: "记分牌" });
  }

  // ------------------------------------------------------------ props

  private buildProps(): void {
    const treeSpecs: TreeSpec[] = [
      { x: -30, z: 44, scale: 1.1 },
      { x: 18, z: 39, scale: 1 },
      { x: 37, z: 41, scale: 1.15 },
      { x: -40, z: 14, scale: 0.95 },
      { x: -45, z: 50, scale: 1.05 },
      { x: 46, z: 2, scale: 0.95 },
      { x: 12, z: 54, scale: 1 },
      { x: -14, z: 55, scale: 1.12 },
      { x: 51, z: 48, scale: 1 },
      { x: 28, z: 58, scale: 0.92 },
      { x: -50, z: 30, scale: 0.9 },
      { x: 5, z: -12, scale: 1.05 },
      { x: 51, z: -12, scale: 0.9 },
      { x: -44, z: -32, scale: 0.9 }
    ];
    for (const t of treeSpecs) this.addTree(t.x, t.z, t.scale ?? 1);

    // 面包车（车顶哲学家 / 猫王演讲事件用）。
    this.addVan(38, 29.8);
    this.addCar(-8, 58, "#5d8f7b");
    this.addCar(51, 34, "#b64f43");

    // 路灯。
    for (const [x, z] of [
      [-7.5, 27],
      [7.5, 27],
      [-18, 43],
      [17, 38],
      [16, 8],
      [38, 10],
      [40, 39],
      [-38, 24],
      [-38, 43],
      [2, 65],
      [-2, 64]
    ] as const) {
      this.addLamp(x, z);
    }

    // 快递柜。
    this.addLockers(45, -21.8);
    // 垃圾桶站。
    this.addTrashStation(-42, 40);

    // 小区公告栏。
    const notice = new THREE.Group();
    notice.position.set(2.4, 0, 29.3);
    notice.add(box(2.4, 1.6, 0.16, "#735a42", 0, 1.75, 0));
    for (const px of [-1.05, 1.05]) notice.add(box(0.12, 1.4, 0.12, "#4c3a2a", px, 0.6, 0));
    const board = signMesh("公告：猫王争霸赛筹备中", 2.15, {
      width: 520,
      height: 190,
      bg: "#f0e4ca",
      color: "#5e3d29",
      border: "#b08c5c",
      font: '700 46px "Microsoft YaHei", "PingFang SC", sans-serif'
    });
    board.position.set(0, 1.75, 0.1);
    notice.add(board);
    this.scene.add(notice);
    this.colliders.push({ kind: "box", minX: 1.1, maxX: 3.7, minZ: 29.1, maxZ: 29.5, label: "公告栏" });

    // 花坛旁的小草、石头和灌木。
    for (const [x, z, s] of [
      [-33, 15, 1.1],
      [-22, 20, 0.9],
      [44, 42, 1.1],
      [14, 44, 0.8],
      [52, 12, 0.9],
      [-48, 22, 1.2],
      [22, -28, 1],
      [-20, -22, 0.9]
    ] as const) {
      const bush = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.75 * s, 1),
        new THREE.MeshStandardMaterial({ color: "#527d43", roughness: 1, flatShading: true })
      );
      bush.position.set(x, 0.55 * s, z);
      bush.scale.y = 0.7;
      bush.castShadow = true;
      this.scene.add(bush);
    }

    // ---- v0.2 新增：横幅、健身角、石桌象棋、停车棚、共享单车、消防栓 ----
    this.buildBanner();
    this.buildFitnessCorner();
    this.buildStoneTable(11, 4.4);
    this.buildBikeShed(46, 14);
    this.buildSharedBikes();
    this.buildFireHydrant(7.8, 58.5);

    // ---- v0.5 新增：招财猫花坛、门卫室、底商、减速带、草丛野花 ----
    this.buildLandmark();
    this.buildGatehouse();
    this.buildStorefronts();
    this.buildSpeedBumps();
  }

  /** 广场东侧的招财猫花坛：圆形花池 + 坐姿石猫 + 牌匾。 */
  private buildLandmark(): void {
    const cx = 8.2;
    const cz = 10.6;
    const group = new THREE.Group();
    group.position.set(cx, 0, cz);
    group.add(
      lowCylinder(2.0, 2.15, 0.42, 24, "#c9bfae", 0, 0.21, 0),
      lowCylinder(1.9, 1.9, 0.08, 24, "#ddd5c6", 0, 0.46, 0),
      lowCylinder(1.78, 1.78, 0.06, 22, "#7a6247", 0, 0.5, 0)
    );
    const rng = seeded(8811);
    const petalColors = ["#f4a9c4", "#f6e27a", "#ffffff", "#ff9a6b", "#c9a6f2"];
    // 一圈小花。
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2 + rng() * 0.12;
      const rr = 1.28 + rng() * 0.42;
      const fx = Math.cos(a) * rr;
      const fz = Math.sin(a) * rr;
      group.add(lowCylinder(0.02, 0.02, 0.22, 4, "#4f7f3d", fx, 0.63, fz));
      const bloom = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.12 + rng() * 0.05, 0),
        new THREE.MeshStandardMaterial({ color: petalColors[i % petalColors.length], roughness: 0.8, flatShading: true })
      );
      bloom.position.set(fx, 0.78 + rng() * 0.08, fz);
      bloom.castShadow = true;
      group.add(bloom);
    }
    // 几团小灌木。
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.4;
      const bush = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.28 + rng() * 0.1, 1),
        new THREE.MeshStandardMaterial({ color: rng() > 0.5 ? "#4f8140" : "#5e9147", roughness: 1, flatShading: true })
      );
      bush.position.set(Math.cos(a) * 1.05, 0.66, Math.sin(a) * 1.05);
      bush.scale.y = 0.75;
      bush.castShadow = true;
      group.add(bush);
    }
    // 底座 + 招财猫石像（复用写实向猫模型，坐姿）。
    group.add(
      lowCylinder(0.52, 0.66, 0.75, 14, "#b9b0a0", 0, 0.88, 0),
      lowCylinder(0.62, 0.56, 0.12, 14, "#d6cebf", 0, 1.3, 0)
    );
    const statue = new CatModel({
      name: "幸福招财猫",
      fur: "#d9d1c0",
      pattern: "solid",
      eye: "#d9a53a",
      accessory: "collar",
      size: 1.45,
      tail: "long",
      ears: "normal"
    });
    statue.setPose("sit");
    statue.update(0.016);
    statue.group.position.set(0, 1.34, 0.05);
    group.add(statue.group);
    // 小牌匾。
    const plaque = signMesh("幸福花园 · 招财猫", 1.9, {
      width: 420,
      height: 96,
      bg: "#f3ead6",
      color: "#7b5a36",
      border: "#c9a86a",
      font: '900 52px "Microsoft YaHei", "PingFang SC", sans-serif'
    });
    plaque.position.set(0, 0.74, 2.16);
    group.add(plaque);
    group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) m.receiveShadow = true;
    });
    this.scene.add(group);
    this.colliders.push({ kind: "circle", x: cx, z: cz, r: 2.05, label: "招财猫花坛" });
  }

  /** 南门旁的门卫室：小屋子 + 窗户 + 屋顶 + 门牌。 */
  private buildGatehouse(): void {
    const x = 8.9;
    const z = 79.4;
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.add(
      box(2.9, 2.5, 2.4, "#e6dcc6", 0, 1.25, 0, { roughness: 0.9 }),
      box(3.3, 0.18, 2.9, "#7f5f48", 0, 2.68, 0, { roughness: 0.9 }),
      box(3.4, 0.12, 3.0, "#6d5140", 0, 2.56, 0, { roughness: 0.9 })
    );
    // 朝向小区内部的窗户（-z 面）。
    g.add(box(1.75, 1.05, 0.06, "#9fd0e6", 0, 1.62, -1.22, { roughness: 0.25 }));
    g.add(
      box(1.9, 0.08, 0.1, "#f5f1e8", 0, 2.18, -1.24),
      box(1.9, 0.08, 0.1, "#f5f1e8", 0, 1.08, -1.24),
      box(0.07, 1.1, 0.1, "#f5f1e8", 0, 1.62, -1.24),
      box(0.05, 0.6, 0.42, "#b08a5e", -0.72, 1.1, -1.3)
    );
    // 侧门。
    g.add(box(0.08, 2.0, 0.95, "#6b4d3a", 1.48, 1.0, 0.25, { roughness: 0.8 }));
    const sign = signMesh("幸福花园 · 门卫室", 2.4, {
      width: 520,
      height: 110,
      bg: "#2f5f8f",
      color: "#fff1c9",
      border: "#e8b53f",
      font: '900 58px "Microsoft YaHei", "PingFang SC", sans-serif'
    });
    sign.position.set(0, 3.0, 0);
    g.add(sign);
    g.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.castShadow = true;
        m.receiveShadow = true;
      }
    });
    this.scene.add(g);
    this.colliders.push({ kind: "box", minX: x - 1.6, maxX: x + 1.6, minZ: z - 1.35, maxZ: z + 1.35, label: "门卫室" });
  }

  /** 居民楼底商：遮阳棚 + 招牌 + 门面橱窗，让北侧楼底不再只是贴图。 */
  private buildStorefronts(): void {
    const shops: { x: number; z: number; name: string; color: string; tint: string }[] = [
      { x: -30.5, z: -59.25, name: "老李早点铺", color: "#d8a23f", tint: "#fff3d0" },
      { x: -24.2, z: -59.25, name: "快递代收", color: "#3f8f8a", tint: "#e8f6f4" },
      { x: -8.6, z: -59.25, name: "幸福蔬果", color: "#4c8f58", tint: "#ecf6e8" },
      { x: -2.4, z: -59.25, name: "老李修车", color: "#3f6f9e", tint: "#e8f0f8" },
      { x: 19.2, z: -59.25, name: "便民超市", color: "#c4573f", tint: "#fbeae4" },
      { x: 25.4, z: -59.25, name: "爱心驿站", color: "#d28b3f", tint: "#fdf1e2" }
    ];
    for (const shop of shops) {
      const g = new THREE.Group();
      g.position.set(shop.x, 0, shop.z);
      // 门面底墙（浅色板）
      g.add(box(4.6, 2.7, 0.18, shop.tint, 0, 1.45, 0.02, { roughness: 0.9 }));
      // 遮阳棚：斜板 + 三色条纹
      const awning = box(4.8, 0.1, 1.5, shop.color, 0, 2.92, 0.78, { roughness: 0.85 });
      awning.rotation.x = 0.22;
      g.add(awning);
      for (let i = -1; i <= 1; i++) {
        const stripe = box(0.5, 0.025, 1.46, "#fff6e6", i * 1.5, 2.99, 0.8, { roughness: 0.85 });
        stripe.rotation.x = 0.22;
        g.add(stripe);
      }
      // 橱窗 + 门
      g.add(box(1.9, 1.5, 0.08, "#9fd0e6", -1.0, 1.5, 0.15, { roughness: 0.25 }));
      g.add(box(0.12, 1.6, 0.1, "#f5f1e8", -1.0, 1.5, 0.17));
      g.add(box(1.05, 2.05, 0.1, "#5a4433", 1.4, 1.05, 0.15, { roughness: 0.7 }));
      g.add(box(0.86, 0.5, 0.05, "#9fd0e6", 1.4, 1.55, 0.2, { roughness: 0.3 }));
      // 门口货箱 / 花盆
      g.add(box(0.62, 0.42, 0.5, "#b98c5b", -2.75, 0.21, 0.55, { roughness: 0.95 }));
      g.add(box(0.5, 0.34, 0.44, "#c9a06e", -2.72, 0.6, 0.55, { roughness: 0.95 }));
      const pot = lowCylinder(0.18, 0.22, 0.3, 8, "#b96a4a", 2.75, 0.15, 0.55);
      g.add(pot);
      const bush = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.26, 1),
        new THREE.MeshStandardMaterial({ color: "#5c9047", roughness: 1, flatShading: true })
      );
      bush.position.set(2.75, 0.52, 0.55);
      bush.castShadow = true;
      g.add(bush);
      // 招牌
      const sign = signMesh(shop.name, 3.1, {
        width: 520,
        height: 120,
        bg: "#fff6e2",
        color: "#4a3322",
        border: shop.color,
        font: '900 66px "Microsoft YaHei", "PingFang SC", sans-serif'
      });
      sign.position.set(0, 3.72, 0.16);
      g.add(sign);
      g.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh) {
          m.castShadow = true;
          m.receiveShadow = true;
        }
      });
      this.scene.add(g);
    }
  }

  /** 主路上的黄黑减速带。 */
  private buildSpeedBumps(): void {
    for (const z of [62, 41.5]) {
      for (let i = 0; i < 9; i++) {
        const stripe = box(0.72, 0.055, 0.52, i % 2 === 0 ? "#e8c33a" : "#2e2e2e", -2.88 + i * 0.72, 0.035, z, { roughness: 0.85 });
        stripe.castShadow = false;
        this.scene.add(stripe);
      }
    }
  }

  /** 草坪上的野花点缀（一次 draw call 的 InstancedMesh）。 */
  private buildFlowerPatches(): void {
    const count = 240;
    const geo = new THREE.IcosahedronGeometry(0.085, 0);
    const mat = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.85, flatShading: true });
    const inst = new THREE.InstancedMesh(geo, mat, count);
    const palette = ["#f6e27a", "#ffffff", "#f4a9c4", "#c9a6f2", "#ff9a6b", "#9fd8ff"];
    const rng = seeded(5521);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    let placed = 0;
    let guard = 0;
    while (placed < count && guard < 6000) {
      guard++;
      const x = (rng() * 2 - 1) * 80;
      const z = (rng() * 2 - 1) * 80;
      if (Math.abs(x) < 4.2) continue;
      if (Math.hypot(x, z - 8) < 17.4) continue;
      if (x > 18 && x < 35 && z > -2 && z < 22) continue;
      if (x > -42 && x < -12 && z > 28 && z < 34) continue;
      if (x > 2 && x < 8 && z > 35 && z < 41) continue;
      if (this.isBlocked(x, z, 0.45)) continue;
      dummy.position.set(x, 0.2 + rng() * 0.1, z);
      dummy.rotation.set(rng() * 0.6, rng() * Math.PI * 2, rng() * 0.6);
      const s = 0.75 + rng() * 0.9;
      dummy.scale.set(s, s * 0.8, s);
      dummy.updateMatrix();
      inst.setMatrixAt(placed, dummy.matrix);
      color.set(palette[Math.floor(rng() * palette.length)]);
      inst.setColorAt(placed, color);
      placed++;
    }
    inst.count = placed;
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    inst.castShadow = false;
    inst.receiveShadow = false;
    this.scene.add(inst);
  }

  private addTree(x: number, z: number, scale: number): void {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3 * scale, 0.46 * scale, 3.3 * scale, 7),
      new THREE.MeshStandardMaterial({ color: "#785436", roughness: 1, flatShading: true })
    );
    trunk.position.y = 1.65 * scale;
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    group.add(trunk);
    // 分叉的树枝。
    const branchMat = new THREE.MeshStandardMaterial({ color: "#6f4c31", roughness: 1, flatShading: true });
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.7;
      const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * scale, 0.15 * scale, 1.7 * scale, 5), branchMat);
      branch.position.set(Math.cos(a) * 0.42 * scale, (3.35 + i * 0.12) * scale, Math.sin(a) * 0.42 * scale);
      branch.rotation.z = Math.cos(a) * 0.62;
      branch.rotation.x = Math.sin(a) * 0.62;
      branch.castShadow = true;
      group.add(branch);
    }
    const canopy = new THREE.Group();
    canopy.position.y = 4.15 * scale;
    // 每棵树按坐标做一点色相 / 明度偏移，让整排树冠不完全是同一个绿。
    const hash = Math.abs(Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1;
    const tint = new THREE.Color("#ffffff").lerp(hash > 0.5 ? new THREE.Color("#e8f2c4") : new THREE.Color("#ffe9c9"), 0.28);
    const baseColors = ["#4f8140", "#5e9147", "#43723b", "#6a9a4f"];
    const shift = Math.floor(hash * 4);
    const colors = baseColors.map((_c, i) => "#" + new THREE.Color(baseColors[(i + shift) % 4]).multiply(tint).getHexString());
    const layout: [number, number, number, number, string][] = [
      [0, 0.3, 0, 1.55, colors[0]],
      [-1.0, 0.1, 0.3, 1.2, colors[1]],
      [1.0, 0.15, -0.2, 1.25, colors[2]],
      [0.4, 0.9, 0.8, 1.05, colors[3]],
      [-0.5, 0.8, -0.9, 1.1, colors[2]],
      [0.2, -0.25, 1.25, 0.95, colors[1]]
    ];
    for (const [bx, by, bz, br, bc] of layout) {
      const blob = new THREE.Mesh(
        new THREE.IcosahedronGeometry(br * scale, 1),
        new THREE.MeshStandardMaterial({ color: bc, roughness: 1, flatShading: true })
      );
      blob.position.set(bx * scale, by * scale, bz * scale);
      blob.scale.y = 0.78;
      blob.castShadow = true;
      blob.receiveShadow = true;
      canopy.add(blob);
    }
    group.add(canopy);
    // 树池：一圈石沿 + 里面的泥土。
    const pitRim = new THREE.Mesh(
      new THREE.RingGeometry(0.6 * scale, 0.96 * scale, 18),
      new THREE.MeshStandardMaterial({ color: "#b8a488", roughness: 1 })
    );
    pitRim.rotation.x = -Math.PI / 2;
    pitRim.position.y = 0.04;
    pitRim.receiveShadow = true;
    group.add(pitRim);
    const soil = new THREE.Mesh(new THREE.CircleGeometry(0.6 * scale, 16), new THREE.MeshStandardMaterial({ color: "#7a6247", roughness: 1 }));
    soil.rotation.x = -Math.PI / 2;
    soil.position.y = 0.035;
    group.add(soil);
    this.scene.add(group);
    this.swaying.push({ group: canopy, phase: x * 0.2 + z * 0.1, amp: 0.024 });
    this.colliders.push({ kind: "circle", x, z, r: 0.48 * scale, label: "树" });
    this.mapTrees.push({ x, z, r: 1.1 * scale });
  }

  private addVan(x: number, z: number): void {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    const bodyColor = "#e6e0d2";
    group.add(box(2.2, 1.65, 4.4, bodyColor, 0, 1.2, 0));
    group.add(box(2.22, 0.5, 4.42, "#a94c3e", 0, 0.72, 0));
    group.add(box(1.85, 0.55, 1.5, "#42657f", 0, 1.82, 1.25));
    group.add(box(1.85, 0.55, 1.3, "#3b5a70", 0, 1.82, -0.5));
    for (const wz of [-1.35, 1.35]) {
      for (const wx of [-1.12, 1.12]) {
        const wheel = lowCylinder(0.42, 0.42, 0.26, 12, "#2e2e2d", wx, 0.42, wz);
        wheel.rotation.z = Math.PI / 2;
        group.add(wheel);
      }
    }
    const text = signMesh("幸福搬家", 1.8, {
      width: 380,
      height: 90,
      bg: "#e6e0d2",
      color: "#76a1c3",
      font: '900 54px "Microsoft YaHei", sans-serif'
    });
    text.position.set(1.12, 1.16, 0.2);
    text.rotation.y = Math.PI / 2;
    group.add(text);
    this.scene.add(group);
    this.colliders.push({ kind: "box", minX: x - 1.25, maxX: x + 1.25, minZ: z - 2.35, maxZ: z + 2.35, label: "面包车" });
  }

  private addCar(x: number, z: number, color: string): void {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.add(box(1.9, 0.78, 4.0, color, 0, 0.78, 0));
    group.add(box(1.65, 0.65, 2.0, "#445c6d", 0, 1.48, -0.15));
    group.add(box(1.7, 0.14, 2.05, color, 0, 1.86, -0.15));
    for (const wz of [-1.25, 1.25]) {
      for (const wx of [-0.98, 0.98]) {
        const wheel = lowCylinder(0.35, 0.35, 0.22, 10, "#292929", wx, 0.35, wz);
        wheel.rotation.z = Math.PI / 2;
        group.add(wheel);
      }
    }
    this.scene.add(group);
    this.colliders.push({ kind: "box", minX: x - 1.05, maxX: x + 1.05, minZ: z - 2.1, maxZ: z + 2.1, label: "汽车" });
  }

  private addLamp(x: number, z: number): void {
    this.scene.add(lowCylinder(0.075, 0.11, 4.9, 8, "#4c5357", x, 2.45, z));
    const head = box(0.55, 0.2, 0.3, "#e8e0c8", x, 4.95, z);
    this.scene.add(head);
    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 8, 6),
      new THREE.MeshStandardMaterial({ color: "#fff2bb", emissive: "#ffdf88", emissiveIntensity: 0.65, roughness: 0.5 })
    );
    glow.position.set(x, 4.76, z);
    this.scene.add(glow);
    this.colliders.push({ kind: "circle", x, z, r: 0.22, label: "路灯" });
  }

  private addLockers(x: number, z: number): void {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    const colors = ["#e9a34a", "#5d97c3", "#d4665d", "#e2c65f", "#72aa81", "#8f79bd"];
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 3; col++) {
        const locker = box(1.25, 1.0, 0.7, colors[row * 3 + col], -1.6 + col * 1.6, 0.7 + row * 1.05, 0);
        group.add(locker);
        const slot = box(0.35, 0.16, 0.02, "#2f363b", -1.6 + col * 1.6, 0.56 + row * 1.05, 0.36);
        group.add(slot);
      }
    }
    group.add(box(5.0, 0.3, 1.0, "#7b8083", 0, 2.2, -0.1));
    const sign = signMesh("幸福快递柜", 2.6, {
      width: 360,
      height: 90,
      bg: "#f3e9d7",
      color: "#b34f3c",
      font: '900 54px "Microsoft YaHei", sans-serif'
    });
    sign.position.set(0, 2.2, 0.42);
    group.add(sign);
    this.scene.add(group);
    this.colliders.push({ kind: "box", minX: x - 2.6, maxX: x + 2.6, minZ: z - 0.5, maxZ: z + 0.5, label: "快递柜" });
  }

  private addTrashStation(x: number, z: number): void {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    const colors = ["#3f7f99", "#4d8f57", "#6e7275"];
    for (let i = 0; i < 3; i++) {
      const bin = new THREE.Group();
      bin.position.set(-1.5 + i * 1.5, 0, 0);
      bin.add(lowCylinder(0.53, 0.45, 1.05, 10, colors[i], 0, 0.53, 0));
      bin.add(lowCylinder(0.58, 0.58, 0.1, 10, "#3c4144", 0, 1.12, 0));
      bin.add(box(0.58, 0.16, 0.04, "#e7e2d4", 0, 0.72, 0.49));
      group.add(bin);
    }
    group.add(box(2.6, 0.15, 0.9, "#6f6253", 0, 1.7, -0.65));
    this.scene.add(group);
    for (let i = 0; i < 3; i++) {
      this.colliders.push({ kind: "circle", x: x - 1.5 + i * 1.5, z, r: 0.6, label: "垃圾桶" });
    }
  }

  // ------------------------------------------------------------ interactables

  private buildInteractables(): void {
    // 猫窝饭盆区，就在出生点旁边。
    const home = new THREE.Group();
    home.position.set(4.5, 0, 38.2);
    const mat = box(3.6, 0.06, 2.4, "#b9c2a0", 0, 0.08, 0, { roughness: 1 });
    mat.castShadow = false;
    home.add(mat);
    this.scene.add(home);

    this.addFoodBowl(3.2, 36.8, "猫饭盆", 42, 4, "埋头干饭，饱食 +42，心情 +4。");
    this.addWaterBowl(6.4, 36.8);
    this.addBed(5.3, 39.0);
    this.addLitterPatch(-5.2, 39.0);

    // 猫窝旁：猫抓柱 + 毛线球（装饰，让猫饭点更像猫的据点）。
    const scratch = new THREE.Group();
    scratch.position.set(7.2, 0, 38.6);
    scratch.add(box(0.52, 0.08, 0.52, "#b58f63", 0, 0.04, 0));
    scratch.add(lowCylinder(0.1, 0.11, 1.0, 8, "#d8c59b", 0, 0.56, 0));
    scratch.add(lowCylinder(0.2, 0.2, 0.08, 10, "#b58f63", 0, 1.1, 0));
    scratch.add(box(0.3, 0.04, 0.04, "#8a6a45", 0.22, 1.02, 0));
    const toy = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 10, 8),
      new THREE.MeshStandardMaterial({ color: "#e8707a", roughness: 0.9, flatShading: true })
    );
    toy.position.set(0.34, 0.9, 0);
    scratch.add(toy);
    scratch.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.castShadow = true;
        m.receiveShadow = true;
      }
    });
    this.scene.add(scratch);
    this.colliders.push({ kind: "circle", x: 7.2, z: 38.6, r: 0.3, label: "猫抓柱" });
    const yarn = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 10, 8),
      new THREE.MeshStandardMaterial({ color: "#5aa9d6", roughness: 0.9, flatShading: true })
    );
    yarn.position.set(4.5, 0.1, 37.35);
    yarn.castShadow = true;
    this.scene.add(yarn);

    // 广场附近的公共水龙头。
    this.addWaterBowl(12.5, 20.5, "公共水碗");
    // 公告栏。
    this.addInteractable({
      id: "notice",
      kind: "notice",
      label: "看小区公告",
      position: new THREE.Vector3(2.4, 0, 29.3),
      radius: 2.5,
      duration: 1.0,
      effects: { mood: 3 },
      toast: "公告：第一届幸福花园猫王争霸赛筹备中，欢迎各位基米报名。",
      noticeText: "猫王争霸赛筹备中"
    });
  }

  private addFoodBowl(x: number, z: number, label: string, hunger: number, mood: number, toast: string): void {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.add(lowCylinder(0.38, 0.31, 0.16, 10, "#3e8c82", 0, 0.1, 0));
    const foodMat = new THREE.MeshStandardMaterial({ color: "#b77e45", roughness: 1 });
    for (let i = 0; i < 7; i++) {
      const pellet = new THREE.Mesh(new THREE.IcosahedronGeometry(0.065 + (i % 3) * 0.012, 0), foodMat);
      const a = (i / 7) * Math.PI * 2;
      pellet.position.set(Math.cos(a) * 0.16, 0.18, Math.sin(a) * 0.16);
      pellet.castShadow = true;
      group.add(pellet);
    }
    this.scene.add(group);
    this.addInteractable({
      id: `food-${x}-${z}`,
      kind: "food",
      label,
      position: new THREE.Vector3(x, 0, z),
      radius: 2.3,
      duration: 1.2,
      effects: { hunger, mood },
      toast
    });
  }

  private addWaterBowl(x: number, z: number, label = "喝水"): void {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.add(lowCylinder(0.4, 0.3, 0.14, 10, "#7c8e97", 0, 0.09, 0));
    const water = new THREE.Mesh(
      new THREE.CircleGeometry(0.31, 18),
      new THREE.MeshStandardMaterial({ color: "#72b6d6", transparent: true, opacity: 0.85, roughness: 0.25 })
    );
    water.rotation.x = -Math.PI / 2;
    water.position.y = 0.18;
    group.add(water);
    this.waterMeshes.push({ mesh: water, baseY: 0.18 });
    this.scene.add(group);
    this.addInteractable({
      id: `water-${x}-${z}`,
      kind: "water",
      label,
      position: new THREE.Vector3(x, 0, z),
      radius: 2.3,
      duration: 1.05,
      effects: { water: 50, mood: 2 },
      toast: "吨吨吨。水分 +50，心情 +2。"
    });
  }

  private addBed(x: number, z: number): void {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.add(box(1.05, 0.14, 1.35, "#8f6247", 0, 0.17, 0));
    group.add(box(0.92, 0.17, 1.2, "#d85f70", 0, 0.3, 0));
    group.add(box(0.72, 0.12, 0.35, "#f2ded2", 0, 0.44, -0.38));
    const pillow = new THREE.Mesh(new THREE.SphereGeometry(0.23, 10, 6), new THREE.MeshStandardMaterial({ color: "#fff1dc", roughness: 0.9, flatShading: true }));
    pillow.position.set(-0.18, 0.49, 0.38);
    pillow.scale.set(1.2, 0.55, 1);
    pillow.castShadow = true;
    group.add(pillow);
    this.scene.add(group);
    this.addInteractable({
      id: `bed-${x}-${z}`,
      kind: "bed",
      label: "猫窝睡一觉",
      position: new THREE.Vector3(x, 0, z),
      radius: 2.3,
      duration: 1.8,
      effects: { energy: 68, mood: 6 },
      toast: "你在猫窝里睡成一团，精力 +68，心情 +6。"
    });
  }

  private addLitterPatch(x: number, z: number): void {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    const dirt = new THREE.Mesh(
      new THREE.CircleGeometry(1.15, 14),
      new THREE.MeshStandardMaterial({ color: "#82735a", roughness: 1 })
    );
    dirt.rotation.x = -Math.PI / 2;
    dirt.position.y = 0.05;
    group.add(dirt);
    const grassMat = new THREE.MeshStandardMaterial({ color: "#5c8748", roughness: 1, flatShading: true });
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const blade = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.35 + (i % 3) * 0.08, 4), grassMat);
      blade.position.set(Math.cos(a) * 1.0, 0.18, Math.sin(a) * 1.0);
      blade.castShadow = true;
      group.add(blade);
    }
    this.scene.add(group);
    this.addInteractable({
      id: `litter-${x}-${z}`,
      kind: "litter",
      label: "草丛里方便一下",
      position: new THREE.Vector3(x, 0, z),
      radius: 2.1,
      duration: 1.35,
      effects: { needLitter: -100, mood: 6 },
      toast: "一身轻松。便意清零，心情 +6。"
    });
  }

  private addInteractable(entry: Omit<Interactable, "id"> & { id: string }): void {
    this.interactables.push(entry);
  }

  // ------------------------------------------------------------ clouds

  private buildClouds(): void {
    const cloudMat = new THREE.MeshBasicMaterial({ color: "#6d7484", transparent: true, opacity: 0.62, fog: false });
    for (let i = 0; i < 11; i++) {
      const g = new THREE.Group();
      const n = 3 + (i % 3);
      for (let j = 0; j < n; j++) {
        const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(3.1 + (j % 2) * 1.8, 1), cloudMat);
        puff.position.set((j - n / 2) * 4.1, (j % 2) * 1.1, (j % 3) * 1.6 - 1.5);
        puff.scale.y = 0.52;
        g.add(puff);
      }
      g.position.set(-95 + i * 19, 42 + (i % 3) * 7, -78 + (i * 37) % 140);
      this.scene.add(g);
      this.clouds.push({ group: g, speed: 0.5 + (i % 3) * 0.16, phase: i });
    }
  }

  private buildBirds(): void {
    const wingMat = new THREE.MeshBasicMaterial({ color: "#39424c", side: THREE.DoubleSide });
    for (let i = 0; i < 11; i++) {
      const group = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 5), wingMat);
      body.scale.set(0.55, 0.5, 1.4);
      const wingGeo = new THREE.PlaneGeometry(0.95, 0.3);
      const wingL = new THREE.Mesh(wingGeo, wingMat);
      wingL.position.x = -0.46;
      const wingR = new THREE.Mesh(wingGeo, wingMat);
      wingR.position.x = 0.46;
      group.add(body, wingL, wingR);
      const radius = 16 + (i % 4) * 7;
      this.scene.add(group);
      this.birds.push({
        group,
        wingL,
        wingR,
        radius,
        height: 19 + (i % 3) * 5 + (i > 3 ? 6 : 0),
        speed: 0.14 + (i % 3) * 0.04,
        angle: (i / 11) * Math.PI * 2 + i,
        flap: i * 1.3
      });
    }
  }

  private buildFlowerLife(): void {
    // 树下飘落的叶子。
    const leafGeo = new THREE.PlaneGeometry(0.2, 0.12);
    const leafColors = ["#5f8f45", "#7fa951", "#d8b64b", "#c9873f"];
    const rng = seeded(9127);
    for (let i = 0; i < 48; i++) {
      const tree = this.mapTrees[Math.floor(rng() * Math.max(1, this.mapTrees.length))];
      const material = new THREE.MeshBasicMaterial({ color: leafColors[i % leafColors.length], side: THREE.DoubleSide, transparent: true, opacity: 0.92 });
      const leaf = new THREE.Mesh(leafGeo, material);
      this.scene.add(leaf);
      this.leaves.push({
        mesh: leaf,
        cx: tree?.x ?? 0,
        cz: tree?.z ?? 8,
        r: 1.5 + rng() * 4,
        phase: rng() * 10,
        speed: 0.22 + rng() * 0.2,
        fall: 0.07 + rng() * 0.07,
        spin: 1.5 + rng() * 2.5
      });
    }

    // 花坛边的蝴蝶。
    const spots: [number, number][] = [
      [-32, 48],
      [9, 24],
      [-10, 4],
      [44, 42]
    ];
    const wingColors = ["#fff4c4", "#ffd1e2", "#ffd98c", "#d9ecff"];
    for (let i = 0; i < 14; i++) {
      const group = new THREE.Group();
      const wingMat = new THREE.MeshBasicMaterial({ color: wingColors[i % wingColors.length], side: THREE.DoubleSide });
      const wingL = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.16), wingMat);
      wingL.position.x = -0.1;
      const wingR = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.16), wingMat);
      wingR.position.x = 0.1;
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.1, 2, 4), new THREE.MeshBasicMaterial({ color: "#3c3227" }));
      body.rotation.x = Math.PI / 2;
      group.add(wingL, wingR, body);
      this.scene.add(group);
      const spot = spots[i % spots.length];
      this.butterflies.push({
        group,
        wingL,
        wingR,
        cx: spot[0],
        cz: spot[1],
        r: 1.2 + (i % 3) * 0.8,
        phase: i * 1.7,
        speed: 0.5 + (i % 4) * 0.16
      });
    }
  }

  private buildGrassTufts(): void {
    const geo = new THREE.ConeGeometry(0.07, 0.36, 4);
    const material = new THREE.MeshStandardMaterial({ color: "#5f8f4a", roughness: 1, flatShading: true });
    const count = 260;
    const inst = new THREE.InstancedMesh(geo, material, count);
    const rng = seeded(4471);
    const dummy = new THREE.Object3D();
    let placed = 0;
    let guard = 0;
    while (placed < count && guard < 4000) {
      guard++;
      const x = (rng() * 2 - 1) * 82;
      const z = (rng() * 2 - 1) * 82;
      if (Math.abs(x) < 5.2) continue; // 主路
      if (Math.hypot(x, z - 8) < 18.5) continue; // 广场
      if (x > 18 && x < 35 && z > -2 && z < 22) continue; // 篮球场
      if (x > -42 && x < -12 && z > 28 && z < 34) continue; // 菜市场
      if (x > 2 && x < 8 && z > 35 && z < 41) continue; // 猫窝
      if (this.isBlocked(x, z, 0.4)) continue;
      dummy.position.set(x, 0.14 + rng() * 0.06, z);
      dummy.rotation.set(0, rng() * Math.PI, 0);
      const s = 0.7 + rng() * 0.9;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      inst.setMatrixAt(placed, dummy.matrix);
      placed++;
    }
    inst.count = placed;
    inst.instanceMatrix.needsUpdate = true;
    inst.receiveShadow = true;
    inst.castShadow = false;
    this.scene.add(inst);
  }

  // ------------------------------------------------------------ 小区健身区 / 石桌 / 车棚 / 横幅

  private buildFitnessCorner(): void {
    const cx = -25;
    const cz = 17.5;
    const pad = new THREE.Mesh(
      new THREE.CircleGeometry(5.6, 28),
      new THREE.MeshStandardMaterial({ color: "#c9bea8", roughness: 1, flatShading: true })
    );
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(cx, 0.02, cz);
    pad.receiveShadow = true;
    this.scene.add(pad);
    const rim = new THREE.Mesh(
      new THREE.RingGeometry(5.6, 6.0, 28),
      new THREE.MeshStandardMaterial({ color: "#a8916f", roughness: 1 })
    );
    rim.rotation.x = -Math.PI / 2;
    rim.position.set(cx, 0.025, cz);
    this.scene.add(rim);
    const blue = "#3f7fb8";
    const yellow = "#e8b53f";
    const steel = "#7a8288";

    // 漫步机（太空漫步机）：两个摆腿会轻轻晃。
    const walker = new THREE.Group();
    walker.position.set(cx - 2.2, 0, cz - 1.1);
    walker.rotation.y = 0.5;
    walker.add(lowCylinder(0.09, 0.11, 1.55, 8, blue, 0, 0.78, 0));
    walker.add(box(1.5, 0.08, 0.08, blue, 0, 1.55, 0));
    for (const side of [-1, 1]) {
      const swing = new THREE.Group();
      swing.position.set(side * 0.55, 1.5, 0);
      swing.add(box(0.035, 0.95, 0.035, steel, 0, -0.48, 0));
      swing.add(box(0.24, 0.05, 0.42, yellow, 0, -0.95, 0.12));
      walker.add(swing);
      this.swingingProps.push({ group: swing, phase: side * 1.4, amp: 0.34 });
    }
    this.scene.add(walker);
    this.colliders.push({ kind: "circle", x: cx - 2.2, z: cz - 1.1, r: 0.75, label: "漫步机" });

    // 太极揉推器：两个大转盘。
    const wheels = new THREE.Group();
    wheels.position.set(cx + 0.6, 0, cz - 2.3);
    wheels.add(lowCylinder(0.09, 0.11, 1.5, 8, blue, 0, 0.75, 0));
    for (const side of [-1, 1]) {
      const wheel = new THREE.Mesh(
        new THREE.TorusGeometry(0.36, 0.055, 8, 20),
        new THREE.MeshStandardMaterial({ color: yellow, roughness: 0.6, metalness: 0.15 })
      );
      wheel.position.set(side * 0.5, 1.22, 0);
      wheel.rotation.y = Math.PI / 2;
      wheel.castShadow = true;
      wheels.add(wheel);
      for (let k = 0; k < 3; k++) {
        const spoke = box(0.4, 0.035, 0.035, steel, side * 0.5, 1.22, 0);
        spoke.rotation.x = (k / 3) * Math.PI;
        wheels.add(spoke);
      }
      wheels.add(box(0.34, 0.05, 0.05, steel, side * 0.3, 1.22, 0));
    }
    this.scene.add(wheels);
    this.colliders.push({ kind: "circle", x: cx + 0.6, z: cz - 2.3, r: 0.7, label: "太极揉推器" });

    // 单杠 + 双杠。
    const bar = new THREE.Group();
    bar.position.set(cx + 2.9, 0, cz + 0.6);
    for (const side of [-1, 1]) {
      bar.add(lowCylinder(0.07, 0.08, 2.3, 8, blue, side * 1.1, 1.15, 0));
      bar.add(box(0.1, 0.05, 0.5, blue, side * 1.1, 0.03, 0));
    }
    const crossbar = lowCylinder(0.045, 0.045, 2.5, 8, steel, 0, 2.28, 0);
    crossbar.rotation.z = Math.PI / 2;
    bar.add(crossbar);
    for (const side of [-1, 1]) {
      const rail = lowCylinder(0.04, 0.04, 1.5, 8, yellow, side * 0.35, 1.2, 0.9);
      rail.rotation.x = Math.PI / 2;
      bar.add(rail);
      for (const zz of [0.2, 1.6]) bar.add(lowCylinder(0.06, 0.07, 1.2, 8, blue, side * 0.35, 0.6, zz));
    }
    this.scene.add(bar);
    this.colliders.push({ kind: "box", minX: cx + 1.6, maxX: cx + 4.2, minZ: cz + 0.2, maxZ: cz + 2.6, label: "健身单杠" });

    // 指示牌。
    const sign = signMesh("幸福健身角", 2.2, {
      width: 420,
      height: 120,
      bg: "#2f6d9e",
      color: "#fff1c9",
      border: "#e8b53f",
      font: '900 68px "Microsoft YaHei", "PingFang SC", sans-serif'
    });
    sign.position.set(cx, 2.6, cz - 3.4);
    sign.rotation.y = 0.45;
    this.scene.add(sign);
    const post = lowCylinder(0.06, 0.07, 2.7, 6, "#6c6259", cx, 1.35, cz - 3.4);
    this.scene.add(post);
    this.colliders.push({ kind: "circle", x: cx, z: cz - 3.4, r: 0.25, label: "健身角牌" });
  }

  private buildStoneTable(x: number, z: number): void {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    const top = lowCylinder(0.8, 0.8, 0.14, 16, "#c7c2b5", 0, 0.78, 0);
    const base = lowCylinder(0.26, 0.36, 0.72, 10, "#aca698", 0, 0.36, 0);
    const table = new THREE.Group();
    table.add(top, base);
    group.add(table);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const stool = new THREE.Group();
      stool.position.set(Math.cos(a) * 1.35, 0, Math.sin(a) * 1.35);
      stool.add(lowCylinder(0.27, 0.3, 0.42, 10, "#c7c2b5", 0, 0.21, 0));
      group.add(stool);
    }
    // 棋盘 + 几颗象棋棋子。
    const board = box(0.9, 0.03, 0.9, "#d9b57a", 0, 0.86, 0, { roughness: 0.85 });
    group.add(board);
    const rng = seeded(Math.floor(x * 31 + z * 7));
    for (let i = 0; i < 8; i++) {
      const piece = lowCylinder(0.075, 0.075, 0.035, 12, i % 2 === 0 ? "#b5432f" : "#2f3b33", (rng() - 0.5) * 0.7, 0.9, (rng() - 0.5) * 0.7);
      piece.castShadow = false;
      group.add(piece);
    }
    group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.castShadow = true;
        m.receiveShadow = true;
      }
    });
    this.scene.add(group);
    this.colliders.push({ kind: "circle", x, z, r: 0.95, label: "石桌" });
    this.addInteractable({
      id: `stone-table-${x}-${z}`,
      kind: "rest",
      label: "围观石桌下象棋",
      position: new THREE.Vector3(x, 0, z),
      radius: 3.0,
      duration: 1.3,
      effects: { mood: 8, energy: 4 },
      toast: "你蹲在石桌旁看了半盘残局，虽然没看懂，但心情 +8。"
    });
  }

  private addBicycle(parent: THREE.Group, x: number, z: number, rot: number, color: string): void {
    const bike = new THREE.Group();
    bike.position.set(x, 0, z);
    bike.rotation.y = rot;
    const frameMat = new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.2, flatShading: true });
    const tireMat = new THREE.MeshStandardMaterial({ color: "#26282a", roughness: 0.9, flatShading: true });
    for (const wz of [-0.52, 0.52]) {
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.045, 6, 16), tireMat);
      wheel.position.set(0, 0.33, wz);
      wheel.rotation.y = Math.PI / 2;
      wheel.castShadow = true;
      bike.add(wheel);
      const hub = lowCylinder(0.05, 0.05, 0.05, 8, "#c9c9c9", 0, 0.33, wz);
      hub.rotation.z = Math.PI / 2;
      bike.add(hub);
    }
    const bar1 = box(0.04, 0.04, 0.9, color, 0, 0.62, 0, { metalness: 0.2, roughness: 0.55 });
    bar1.rotation.x = 0.25;
    const seatPost = box(0.04, 0.4, 0.04, "#3c3f42", 0, 0.68, -0.12);
    const handle = box(0.5, 0.04, 0.04, "#3c3f42", 0, 0.92, 0.38);
    const seat = box(0.16, 0.05, 0.26, "#2c2c2c", 0, 0.9, -0.14);
    bike.add(bar1, seatPost, handle, seat);
    const fork = box(0.04, 0.6, 0.04, color, 0, 0.62, 0.42, { roughness: 0.55, metalness: 0.2 });
    fork.rotation.x = -0.2;
    bike.add(fork);
    parent.add(bike);
  }

  private buildBikeShed(x: number, z: number): void {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    const blue = "#4b7ea6";
    // 雨棚 + 立柱。
    const roof = box(4.2, 0.14, 7.4, blue, 0, 2.55, 0, { roughness: 0.7 });
    roof.rotation.z = 0.08;
    group.add(roof);
    for (const sx of [-1.85, 1.85]) {
      for (const sz of [-3.4, 0, 3.4]) {
        group.add(lowCylinder(0.07, 0.08, 2.45, 8, "#5d6670", sx, 1.22, sz));
      }
    }
    const colors = ["#e8b53f", "#3f8fa3", "#d4665d", "#6aa878", "#8f79bd", "#d9d2c2"];
    for (let i = 0; i < 5; i++) {
      this.addBicycle(group, i % 2 === 0 ? -0.8 : 0.8, -2.7 + i * 1.35, 0.08 * (i % 2 === 0 ? 1 : -1), colors[i]);
    }
    // 顶棚招牌。
    const sign = signMesh("便民停车棚", 2.4, {
      width: 420,
      height: 110,
      bg: "#f3ead6",
      color: "#33587a",
      border: "#4b7ea6",
      font: '900 66px "Microsoft YaHei", "PingFang SC", sans-serif'
    });
    sign.position.set(0, 2.95, 3.72);
    group.add(sign);
    this.scene.add(group);
    this.colliders.push({ kind: "box", minX: x - 2.1, maxX: x + 2.1, minZ: z - 3.6, maxZ: z + 3.6, label: "停车棚" });
  }

  private buildBanner(): void {
    const z = 23.8;
    const span = 3.55;
    for (const x of [-span, span]) {
      this.scene.add(lowCylinder(0.075, 0.095, 4.6, 8, "#8a8378", x, 2.3, z));
      this.colliders.push({ kind: "circle", x, z, r: 0.22, label: "横幅立杆" });
    }
    const banner = signMesh("幸福花园是我家  文明养宠靠大家", span * 2, {
      width: 900,
      height: 112,
      bg: "#c7392f",
      color: "#ffe9a8",
      border: "#f0c35e",
      font: '900 68px "Microsoft YaHei", "PingFang SC", sans-serif'
    });
    banner.position.set(0, 4.05, z);
    this.scene.add(banner);
    const rail = box(span * 2 + 0.3, 0.07, 0.07, "#6c655b", 0, 4.62, z);
    this.scene.add(rail);
  }

  private buildSharedBikes(): void {
    const group = new THREE.Group();
    const colors = ["#f0c53a", "#4b9bdb", "#f0c53a"];
    for (let i = 0; i < 3; i++) {
      this.addBicycle(group, -8 + i * 1.1, 67.5, 0.25, colors[i]);
    }
    this.scene.add(group);
    // 一排共享单车用一个长条碰撞体，避免玩家在车轮间卡住。
    this.colliders.push({ kind: "box", minX: -8.6, maxX: -5.6, minZ: 67.0, maxZ: 68.6, label: "共享单车" });
    const sign = signMesh("共享单车 停放点", 2.0, {
      width: 420,
      height: 110,
      bg: "#fff1c9",
      color: "#b34f3c",
      border: "#e8b53f",
      font: '900 52px "Microsoft YaHei", "PingFang SC", sans-serif'
    });
    sign.position.set(-7.1, 1.5, 66.6);
    this.scene.add(sign);
    this.scene.add(lowCylinder(0.045, 0.055, 1.5, 6, "#7a746b", -7.1, 0.75, 66.62));
  }

  private buildFireHydrant(x: number, z: number): void {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const red = "#c84434";
    g.add(lowCylinder(0.14, 0.17, 0.62, 10, red, 0, 0.31, 0));
    g.add(lowCylinder(0.11, 0.15, 0.15, 10, red, 0, 0.68, 0));
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 6), new THREE.MeshStandardMaterial({ color: red, roughness: 0.6, flatShading: true }));
    cap.position.y = 0.78;
    cap.castShadow = true;
    g.add(cap);
    for (const side of [-1, 1]) {
      const nozzle = lowCylinder(0.05, 0.05, 0.14, 8, "#9e3529", side * 0.18, 0.44, 0);
      nozzle.rotation.z = Math.PI / 2;
      g.add(nozzle);
    }
    this.scene.add(g);
    this.colliders.push({ kind: "circle", x, z, r: 0.24, label: "消防栓" });
  }

  // ------------------------------------------------------------ queries

  isBlocked(x: number, z: number, radius = 0.35): boolean {
    for (const c of this.colliders) {
      if (c.kind === "box") {
        if (x > c.minX - radius && x < c.maxX + radius && z > c.minZ - radius && z < c.maxZ + radius) return true;
      } else {
        const dx = x - c.x;
        const dz = z - c.z;
        const rr = c.r + radius;
        if (dx * dx + dz * dz < rr * rr) return true;
      }
    }
    return false;
  }

  resolveMovement(x: number, z: number, dx: number, dz: number, radius = 0.33): { x: number; z: number } {
    let nx = x + dx;
    let nz = z;
    if (this.isBlocked(nx, nz, radius)) nx = x;
    nz = z + dz;
    if (this.isBlocked(nx, nz, radius)) nz = z;
    const limit = this.bounds;
    nx = Math.max(-limit, Math.min(limit, nx));
    nz = Math.max(-limit, Math.min(limit, nz));
    return { x: nx, z: nz };
  }

  nearestInteractable(position: THREE.Vector3, maxDistance = 2.6): Interactable | null {
    let best: Interactable | null = null;
    let bestD = maxDistance;
    for (const e of this.interactables) {
      if (e.remainingUses !== undefined && e.remainingUses <= 0) continue;
      if (e.ttl !== undefined && e.ttl <= 0) continue;
      const d = Math.hypot(e.position.x - position.x, e.position.z - position.z);
      if (d < bestD && d <= e.radius) {
        best = e;
        bestD = d;
      }
    }
    return best;
  }

  setHighlight(entry: Interactable | null): void {
    if (!entry) {
      this.highlightRing.visible = false;
      return;
    }
    this.highlightRing.visible = true;
    this.highlightRing.position.set(entry.position.x, 0.055, entry.position.z);
  }

  spawnDynamicFood(kind: "dish" | "fish" | "box", x: number, z: number, label: string, effects: LifeEffects, toast: string): Interactable {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    if (kind === "dish") {
      group.add(lowCylinder(0.33, 0.28, 0.06, 10, "#eef1ef", 0, 0.05, 0));
      const food = new THREE.Mesh(
        new THREE.SphereGeometry(0.2, 9, 6),
        new THREE.MeshStandardMaterial({ color: "#c6843f", roughness: 0.9, flatShading: true })
      );
      food.position.y = 0.2;
      food.scale.y = 0.55;
      food.castShadow = true;
      group.add(food);
    } else if (kind === "fish") {
      const fishMat = new THREE.MeshStandardMaterial({ color: "#b6d4e2", roughness: 0.55, metalness: 0.1, flatShading: true });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 6), fishMat);
      body.scale.set(0.72, 0.55, 1.55);
      body.position.y = 0.2;
      body.castShadow = true;
      group.add(body);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.34, 4), fishMat);
      tail.rotation.x = Math.PI / 2;
      tail.position.set(0, 0.2, -0.5);
      tail.castShadow = true;
      group.add(tail);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 5), new THREE.MeshStandardMaterial({ color: "#151515" }));
      eye.position.set(0.13, 0.31, 0.27);
      group.add(eye);
    } else {
      const cardboard = "#b98e60";
      group.add(box(0.9, 0.62, 0.72, cardboard, 0, 0.31, 0));
      group.add(box(0.42, 0.28, 0.32, "#d7ae78", 0.1, 0.64, 0.1, { roughness: 0.95 }));
    }
    this.dynamicGroup.add(group);
    const entry: Interactable = {
      id: `dynamic-${Math.random().toString(36).slice(2, 9)}`,
      kind: "food",
      label,
      position: new THREE.Vector3(x, 0, z),
      radius: 2.5,
      duration: 1.1,
      effects,
      toast,
      dynamic: true,
      ttl: 26,
      remainingUses: 1
    };
    entry.mesh = group;
    this.interactables.push(entry);
    return entry;
  }

  removeInteractable(entry: Interactable): void {
    const index = this.interactables.indexOf(entry);
    if (index >= 0) this.interactables.splice(index, 1);
    if (entry.dynamic && entry.mesh) {
      this.dynamicGroup.remove(entry.mesh);
    }
    if (this.highlightRing.visible && this.highlightRing.position.x === entry.position.x && this.highlightRing.position.z === entry.position.z) {
      this.highlightRing.visible = false;
    }
  }

  clearDynamicFood(): void {
    for (const entry of [...this.interactables]) {
      if (entry.dynamic) this.removeInteractable(entry);
    }
  }

  update(dt: number, time: number): void {
    this.time = time;
    for (const s of this.swaying) {
      s.group.rotation.z = Math.sin(time * 0.85 + s.phase) * s.amp;
      s.group.rotation.x = Math.cos(time * 0.7 + s.phase) * s.amp * 0.6;
    }
    for (const c of this.clouds) {
      c.group.position.x += c.speed * dt;
      if (c.group.position.x > 96) c.group.position.x = -96;
    }
    for (const w of this.waterMeshes) {
      w.mesh.position.y = w.baseY + Math.sin(time * 2.2) * 0.004;
    }
    const pulse = 1 + Math.sin(time * 5) * 0.06;
    this.highlightRing.scale.set(pulse, pulse, 1);
    this.highlightMat.opacity = 0.62 + Math.sin(time * 5) * 0.2;

    // 飞鸟：绕着广场上空画圈，翅膀扇动。
    for (const bird of this.birds) {
      bird.angle += bird.speed * dt;
      const x = Math.cos(bird.angle) * bird.radius;
      const z = 14 + Math.sin(bird.angle) * bird.radius * 0.8;
      bird.group.position.set(x, bird.height + Math.sin(time * 0.9 + bird.flap) * 1.4, z);
      bird.group.rotation.y = -bird.angle + Math.PI;
      const flap = Math.sin(time * 9 + bird.flap) * 0.65;
      bird.wingL.rotation.z = flap;
      bird.wingR.rotation.z = -flap;
    }

    // 落叶：在树下缓慢打转飘落。
    for (const leaf of this.leaves) {
      const t = time * leaf.speed + leaf.phase;
      const cycle = (time * leaf.fall + leaf.phase * 0.13) % 1;
      const x = leaf.cx + Math.cos(t) * leaf.r;
      const z = leaf.cz + Math.sin(t * 1.3) * leaf.r;
      leaf.mesh.position.set(x, 7.4 * (1 - cycle) + 0.12, z);
      leaf.mesh.rotation.set(t * leaf.spin, t * 0.7, t * leaf.spin * 0.6);
    }

    // 蝴蝶：绕花坛“8”字飞。
    for (const b of this.butterflies) {
      const t = time * b.speed + b.phase;
      b.group.position.set(
        b.cx + Math.sin(t) * b.r,
        0.6 + Math.abs(Math.sin(t * 2.3)) * 0.5,
        b.cz + Math.sin(t * 2) * b.r * 0.55
      );
      b.group.rotation.y = t * 0.8;
      const flap = 0.35 + Math.abs(Math.sin(time * 14 + b.phase)) * 0.85;
      b.wingL.rotation.y = flap;
      b.wingR.rotation.y = -flap;
    }

    // 健身器材的摆腿。
    for (const prop of this.swingingProps) {
      prop.group.rotation.x = Math.sin(time * 1.7 + prop.phase) * prop.amp;
    }
  }

  drawMinimap(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    player: { x: number; z: number; yaw: number },
    cats: { x: number; z: number; active: boolean }[],
    residents: { x: number; z: number }[],
    time: number
  ): void {
    const extent = 190;
    const scale = width / extent;
    const tx = (x: number): number => (x + 95) * scale;
    const tz = (z: number): number => (z + 95) * scale;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#789c62";
    ctx.fillRect(0, 0, width, height);

    // 道路和广场。
    ctx.fillStyle = "#c9bb9f";
    ctx.fillRect(tx(-3.4), tz(8), 6.8 * scale, 77 * scale);
    ctx.fillStyle = "#d6c4a4";
    ctx.beginPath();
    ctx.arc(tx(0), tz(8), 17 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#c77654";
    ctx.fillRect(tx(20), tz(-1), 14 * scale, 22 * scale);
    ctx.fillStyle = "#d4a66f";
    ctx.fillRect(tx(-38), tz(29.2), 24 * scale, 2.4 * scale);
    // 健身角、停车棚、石桌。
    ctx.fillStyle = "#c2b79e";
    ctx.beginPath();
    ctx.arc(tx(-25), tz(17.5), 5.6 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#4b7ea6";
    ctx.fillRect(tx(43.9), tz(10.4), 4.2 * scale, 7.4 * scale);
    ctx.fillStyle = "#a9a396";
    ctx.beginPath();
    ctx.arc(tx(11), tz(4.4), 1.4 * scale, 0, Math.PI * 2);
    ctx.fill();
    // 树和建筑。
    for (const b of this.mapBuildings) {
      ctx.fillStyle = b.color;
      ctx.fillRect(tx(b.x - b.w / 2), tz(b.z - b.d / 2), b.w * scale, b.d * scale);
    }
    for (const t of this.mapTrees) {
      ctx.fillStyle = "rgba(56, 99, 50, 0.85)";
      ctx.beginPath();
      ctx.arc(tx(t.x), tz(t.z), Math.max(2.2, t.r * scale * 0.5), 0, Math.PI * 2);
      ctx.fill();
    }
    // 门。
    ctx.fillStyle = "#8f3b30";
    ctx.fillRect(tx(-4), tz(81.5), 8 * scale, 1.5 * scale);

    const drawDot = (x: number, z: number, color: string, r: number): void => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(tx(x), tz(z), r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(30,25,20,0.6)";
      ctx.lineWidth = 1;
      ctx.stroke();
    };
    for (const r of residents) drawDot(r.x, r.z, "#5fa4e6", 2.2);
    for (const c of cats) {
      if (!c.active) continue;
      const blink = 0.7 + Math.sin(time * 4 + c.x) * 0.2;
      drawDot(c.x, c.z, `rgba(255,171,78,${blink})`, 2.4);
    }
    // 地名小标签（轻微描边，方便第一次逛小区）。
    ctx.font = '900 7px "Microsoft YaHei", sans-serif';
    ctx.textAlign = "center";
    ctx.lineWidth = 1.5;
    const label = (text: string, x: number, z: number): void => {
      ctx.strokeStyle = "rgba(255,250,235,0.7)";
      ctx.strokeText(text, tx(x), tz(z));
      ctx.fillStyle = "#3c3227";
      ctx.fillText(text, tx(x), tz(z));
    };
    label("广场", 0, -1.2);
    label("菜市场", -27, 25.2);
    label("篮球场", 27, 14.2);
    label("猫窝", 4.8, 44.6);
    label("健身角", -25, 9.6);
    // 玩家箭头。
    const px = tx(player.x);
    const pz = tz(player.z);
    const dx = Math.sin(player.yaw);
    const dz = Math.cos(player.yaw);
    const len = 8;
    const sideX = -dz * 4;
    const sideZ = dx * 4;
    ctx.beginPath();
    ctx.moveTo(px + dx * len, pz + dz * len);
    ctx.lineTo(px - dx * 4 + sideX, pz - dz * 4 + sideZ);
    ctx.lineTo(px - dx * 4 - sideX, pz - dz * 4 - sideZ);
    ctx.closePath();
    ctx.fillStyle = "#ffe45a";
    ctx.fill();
    ctx.strokeStyle = "#3b2c1f";
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
}
