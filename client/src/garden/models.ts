import * as THREE from "three";
import type { AccessoryId, Appearance, PatternId, ResidentStyle } from "./content";

function colorMix(hex: string, target: string, amount: number): string {
  const a = new THREE.Color(hex);
  const b = new THREE.Color(target);
  return "#" + a.lerp(b, amount).getHexString();
}

function lum(hex: string): number {
  const c = new THREE.Color(hex);
  return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
}

function mat(color: string, options: Partial<THREE.MeshStandardMaterialParameters> = {}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.82,
    metalness: 0,
    ...options
  });
}

function mesh(
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  position: [number, number, number],
  scale?: [number, number, number],
  rotation?: [number, number, number]
): THREE.Mesh {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(...position);
  if (scale) m.scale.set(...scale);
  if (rotation) m.rotation.set(...rotation);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function ellipsoid(
  material: THREE.Material,
  position: [number, number, number],
  scale: [number, number, number],
  rotation?: [number, number, number],
  segments = 14
): THREE.Mesh {
  return mesh(new THREE.SphereGeometry(1, segments, Math.max(8, Math.round(segments * 0.7))), material, position, scale, rotation);
}

export type CatPose =
  | "idle"
  | "walk"
  | "sleep"
  | "sit"
  | "stare"
  | "dance"
  | "talk"
  | "eat"
  | "drink"
  | "groom"
  | "stretch"
  | "grapple"
  | "stagger"
  | "dead"
  | "attack"
  | "heavy"
  | "crit"
  | "q"
  | "c"
  | "g"
  | "x";

const HEAD_BASE = new THREE.Vector3(0, 0.95, 0.53);
const TAIL_BASE_ROT_X = 0.72;

/**
 * 程序化猫模型 —— “低多边形场景 + 较写实的猫”：
 * - 光滑体块（不再是一颗颗低面球），猫科比例的胸、腹、后腿、颈、头；
 * - 虎斑 / 奶牛 / 三花 / 纯色花纹，白手套、白围嘴、耳内、鼻头、胡须、竖瞳、高光；
 * - 分节尾巴（可以甩、炸毛、卷起来）、可压平的耳朵、可眨的眼睛、可张开的嘴；
 * - 走 / 坐 / 睡 / 舔毛 / 伸懒腰 / 哈气 / 出爪 / 暴击 / 嚼口香糖 / 缠斗 等姿势全部是程序动画。
 * 所有部件都是基础几何体，可整体换成正式 Blender 模型而不影响玩法。
 */
export class CatModel {
  readonly group = new THREE.Group();
  readonly rig = new THREE.Group();
  readonly appearance: Appearance;
  readonly height: number;

  private readonly torso = new THREE.Group();
  private readonly furMat: THREE.MeshStandardMaterial;
  private readonly furMaterials: THREE.MeshStandardMaterial[] = [];

  private readonly head = new THREE.Group();
  private readonly earL: THREE.Group;
  private readonly earR: THREE.Group;
  private readonly eyeL = new THREE.Group();
  private readonly eyeR = new THREE.Group();
  private readonly mouth = new THREE.Mesh();
  private readonly bubble: THREE.Mesh;
  private readonly bubbleMat: THREE.MeshStandardMaterial;
  private readonly tailJoints: THREE.Group[] = [];
  private readonly tailRadius: number[] = [];

  private readonly legFL = new THREE.Group();
  private readonly legFR = new THREE.Group();
  private readonly legBL = new THREE.Group();
  private readonly legBR = new THREE.Group();
  private readonly tailPivot = new THREE.Group();

  private pose: CatPose = "idle";
  private poseT = 0;
  private time = 0;
  private flashT = 0;
  private blinkAt = 2;
  private blinkT = 0;
  private earTwitchAt = 4;
  private earTwitchT = 0;
  private readonly phase: number;

  constructor(appearance: Appearance) {
    this.appearance = appearance;
    this.phase = Math.random() * Math.PI * 2;
    // 类魂风格：毛色整体压低明度、偏干枯，保留玩家选择的色相。
    const furHex = colorMix(appearance.fur, "#2f2822", 0.24);
    this.furMat = mat(furHex, { roughness: 0.7, metalness: 0.02 });
    this.furMaterials.push(this.furMat);
    const lightHex = colorMix(appearance.fur, "#e6dcc6", 0.62);
    const bellyHex = colorMix(appearance.fur, "#d6cbb4", 0.5);
    const darkHex = colorMix(appearance.fur, "#1a1410", 0.55);
    const lightMat = mat(lightHex, { roughness: 0.88 });
    const bellyMat = mat(bellyHex, { roughness: 0.88 });
    const darkMat = mat(darkHex, { roughness: 0.92 });
    this.furMaterials.push(lightMat, bellyMat);
    const cream = lightHex;

    this.group.add(this.rig);
    // 脚底接触阴影：树荫 / 背光处也能把猫“压”在地上。
    const contact = new THREE.Mesh(
      new THREE.CircleGeometry(0.5, 18),
      new THREE.MeshBasicMaterial({ color: "#1e2c1c", transparent: true, opacity: 0.2, depthWrite: false })
    );
    contact.rotation.x = -Math.PI / 2;
    contact.position.y = 0.015;
    contact.renderOrder = 1;
    this.group.add(contact);
    this.group.scale.setScalar(appearance.size);
    this.height = 1.32 * appearance.size;

    this.rig.add(this.torso);

    // ---- 躯干：胸腔、腹腔、后臀、围嘴、肚皮 ----
    this.torso.add(
      ellipsoid(this.furMat, [0, 0.64, -0.05], [0.225, 0.25, 0.4]),
      ellipsoid(this.furMat, [0, 0.66, 0.27], [0.205, 0.235, 0.22]),
      ellipsoid(this.furMat, [0, 0.64, -0.36], [0.235, 0.25, 0.235]),
      ellipsoid(bellyMat, [0, 0.54, 0.0], [0.185, 0.2, 0.34]),
      ellipsoid(bellyMat, [0, 0.61, 0.38], [0.155, 0.18, 0.115])
    );

    // ---- 颈 + 胸口蓬松围脖 ----
    this.torso.add(
      mesh(new THREE.CapsuleGeometry(0.13, 0.16, 6, 12), this.furMat, [0, 0.83, 0.44], [0.95, 1, 1], [0.85, 0, 0]),
      ellipsoid(lightMat, [0, 0.77, 0.39], [0.15, 0.105, 0.105]),
      ellipsoid(lightMat, [0, 0.72, 0.46], [0.115, 0.085, 0.085]),
      ellipsoid(lightMat, [-0.07, 0.79, 0.4], [0.072, 0.068, 0.078]),
      ellipsoid(lightMat, [0.07, 0.79, 0.4], [0.072, 0.068, 0.078])
    );

    // 花纹：在头创建之前画身体部分。
    this.addPattern(appearance.pattern, darkMat, mat, lightMat);

    // ---- 四肢 ----
    const pawMat = mat(cream, { roughness: 0.9 });
    const legGeo = new THREE.CapsuleGeometry(0.058, 0.2, 5, 10);
    const makeFrontLeg = (x: number): THREE.Group => {
      const leg = new THREE.Group();
      leg.position.set(x, 0.58, 0.29);
      const upper = mesh(legGeo, this.furMat, [0, -0.14, 0]);
      leg.add(upper);
      // 虎斑前腿上的两道环纹。
      if (appearance.pattern === "tabby") {
        for (const ringY of [-0.08, -0.19]) {
          const ring = ellipsoid(darkMat, [0, ringY, 0], [0.065, 0.014, 0.065], undefined, 10);
          ring.castShadow = false;
          leg.add(ring);
        }
      }
      // 白手套。
      leg.add(ellipsoid(lightMat, [0, -0.29, 0.0], [0.062, 0.1, 0.066]));
      leg.add(ellipsoid(pawMat, [0, -0.4, 0.035], [0.078, 0.05, 0.11]));
      // 三颗脚趾，让爪子不像一个圆饼。
      for (const tx of [-0.045, -0.015, 0.015, 0.045]) {
        leg.add(ellipsoid(pawMat, [tx, -0.407, 0.118], [0.022, 0.026, 0.034], undefined, 8));
      }
      // 类魂细节：深色爪尖 + 腕部毛簇。
      const clawMat = mat("#cfc2a6", { roughness: 0.45 });
      for (const tx of [-0.045, -0.015, 0.015, 0.045]) {
        const claw = mesh(new THREE.ConeGeometry(0.01, 0.05, 4), clawMat, [tx, -0.418, 0.15], undefined, [Math.PI / 2, 0, 0]);
        claw.castShadow = false;
        leg.add(claw);
      }
      const wristTuft = mesh(new THREE.ConeGeometry(0.05, 0.15, 5), this.furMat, [x > 0 ? 0.045 : -0.045, -0.2, -0.02], undefined, [0.25, 0, x > 0 ? -1.15 : 1.15]);
      wristTuft.castShadow = false;
      leg.add(wristTuft);
      // 皮革护腕 + 暗金环。
      leg.add(
        mesh(new THREE.CylinderGeometry(0.068, 0.072, 0.075, 10, 1, true), mat("#4a3524", { roughness: 0.85 }), [0, -0.22, 0], undefined, [0.05, 0, 0]),
        mesh(new THREE.TorusGeometry(0.07, 0.008, 4, 10), mat("#8a7448", { metalness: 0.5, roughness: 0.4 }), [0, -0.18, 0], undefined, [Math.PI / 2, 0, 0])
      );
      this.rig.add(leg);
      return leg;
    };
    const makeHindLeg = (x: number): THREE.Group => {
      const leg = new THREE.Group();
      leg.position.set(x, 0.62, -0.35);
      // 猫的大腿（“鸡腿”）。
      leg.add(ellipsoid(this.furMat, [0, -0.1, 0.02], [0.105, 0.165, 0.16], [0.25, 0, 0]));
      if (appearance.pattern === "tabby") {
        for (const ringY of [-0.17, -0.33]) {
          const ring = ellipsoid(darkMat, [0, ringY, -0.05], [0.066, 0.014, 0.066], undefined, 10);
          ring.castShadow = false;
          leg.add(ring);
        }
      }
      leg.add(mesh(legGeo, this.furMat, [0, -0.27, -0.05], [0.95, 1, 0.95]));
      leg.add(ellipsoid(lightMat, [0, -0.4, -0.03], [0.06, 0.095, 0.066]));
      leg.add(ellipsoid(pawMat, [0, -0.51, 0.025], [0.08, 0.05, 0.115]));
      for (const tx of [-0.045, -0.015, 0.015, 0.045]) {
        leg.add(ellipsoid(pawMat, [tx, -0.516, 0.114], [0.023, 0.027, 0.036], undefined, 8));
      }
      const clawMat = mat("#cfc2a6", { roughness: 0.45 });
      for (const tx of [-0.045, -0.015, 0.015, 0.045]) {
        const claw = mesh(new THREE.ConeGeometry(0.01, 0.05, 4), clawMat, [tx, -0.525, 0.148], undefined, [Math.PI / 2, 0, 0]);
        claw.castShadow = false;
        leg.add(claw);
      }
      const hockTuft = mesh(new THREE.ConeGeometry(0.055, 0.16, 5), darkMat, [x > 0 ? 0.07 : -0.07, -0.3, -0.12], undefined, [0.35, 0, x > 0 ? -1.0 : 1.0]);
      hockTuft.castShadow = false;
      leg.add(hockTuft);
      // 后腿皮革绑带。
      leg.add(
        mesh(new THREE.CylinderGeometry(0.062, 0.066, 0.07, 10, 1, true), mat("#4a3524", { roughness: 0.85 }), [0, -0.34, -0.03]),
        mesh(new THREE.TorusGeometry(0.064, 0.007, 4, 10), mat("#8a7448", { metalness: 0.5, roughness: 0.4 }), [0, -0.305, -0.025], undefined, [Math.PI / 2, 0, 0])
      );
      this.rig.add(leg);
      return leg;
    };
    const fl = makeFrontLeg(-0.135);
    const fr = makeFrontLeg(0.135);
    const bl = makeHindLeg(-0.155);
    const br = makeHindLeg(0.155);
    this.legFL = fl;
    this.legFR = fr;
    this.legBL = bl;
    this.legBR = br;

    // ---- 尾巴：分节链 ----
    this.tailPivot.position.set(0, 0.73, -0.5);
    this.rig.add(this.tailPivot);
    const tailShort = appearance.tail === "short";
    const segments = tailShort ? 5 : 8;
    const segLen = tailShort ? 0.095 : 0.125;
    let parent: THREE.Group = this.tailPivot;
    for (let i = 0; i < segments; i++) {
      const joint = new THREE.Group();
      joint.position.set(0, 0, i === 0 ? 0 : -segLen);
      const t = i / (segments - 1);
      const radius = (0.062 - t * 0.03) * (tailShort ? 1.08 : 1);
      const ring = appearance.pattern === "tabby" && i > 0 && i % 2 === 0;
      const tip = i === segments - 1;
      const material = tip ? mat(cream, { roughness: 0.9 }) : ring ? darkMat : this.furMat;
      const part = mesh(
        new THREE.CapsuleGeometry(radius, segLen * 0.9, 4, 8),
        material,
        [0, 0, -segLen / 2],
        undefined,
        [Math.PI / 2, 0, 0]
      );
      joint.add(part);
      // 尾巴尖的一小撮蓬松毛。
      if (tip) {
        joint.add(
          ellipsoid(mat(cream, { roughness: 0.9 }), [0, 0, -segLen * 0.92], [radius * 1.5, radius * 1.5, radius * 1.9], undefined, 8)
        );
        joint.add(
          mesh(new THREE.ConeGeometry(radius * 0.9, segLen * 1.6, 5), mat(cream, { roughness: 0.9 }), [0, 0, -segLen * 1.25], undefined, [-Math.PI / 2, 0, 0]),
          mesh(new THREE.ConeGeometry(radius * 0.6, segLen * 1.3, 5), mat(cream, { roughness: 0.9 }), [0.03, 0.01, -segLen * 1.1], undefined, [-Math.PI / 2, 0, 0.5])
        );
      }
      parent.add(joint);
      parent = joint;
      this.tailJoints.push(joint);
      this.tailRadius.push(radius);
    }

    // ---- 头 ----
    this.head.position.copy(HEAD_BASE);
    this.rig.add(this.head);
    this.head.add(
      ellipsoid(this.furMat, [0, 0, 0], [0.195, 0.18, 0.19]),
      // 腮帮子 / 白脸颊
      ellipsoid(lightMat, [-0.115, -0.045, 0.02], [0.108, 0.098, 0.1]),
      ellipsoid(lightMat, [0.115, -0.045, 0.02], [0.108, 0.098, 0.1]),
      // 口鼻
      ellipsoid(lightMat, [0, -0.06, 0.16], [0.088, 0.068, 0.088]),
      ellipsoid(lightMat, [0, -0.1, 0.115], [0.07, 0.055, 0.075]),
      // 腮帮两侧的蓬松毛簇（长毛感）。
      ellipsoid(lightMat, [-0.172, -0.045, -0.01], [0.052, 0.068, 0.056], [0, 0, 0.5]),
      ellipsoid(lightMat, [0.172, -0.045, -0.01], [0.052, 0.068, 0.056], [0, 0, -0.5])
    );
    // 胡须垫上的小点。
    for (const side of [-1, 1]) {
      for (let k = 0; k < 3; k++) {
        this.head.add(
          ellipsoid(darkMat, [side * (0.046 + k * 0.014), -0.072 - (k % 2) * 0.013, 0.224], [0.006, 0.006, 0.004], undefined, 6)
        );
      }
    }
    // 鼻子 & 嘴。
    this.head.add(ellipsoid(mat("#e88b8e", { roughness: 0.5 }), [0, -0.02, 0.238], [0.03, 0.022, 0.022], undefined, 10));
    this.head.add(ellipsoid(mat("#6d3f3c", { roughness: 0.7 }), [0, -0.085, 0.206], [0.028, 0.007, 0.016], undefined, 8));
    this.mouth = ellipsoid(mat("#4d2224", { roughness: 0.7 }), [0, -0.095, 0.2], [0.001, 0.001, 0.001], undefined, 10);
    this.mouth.castShadow = false;
    this.head.add(this.mouth);

    // 额头花纹（虎斑 M 纹）。
    if (appearance.pattern === "tabby") {
      const stripeMat = darkMat;
      this.head.add(
        ellipsoid(stripeMat, [0, 0.165, 0.04], [0.024, 0.014, 0.075], undefined, 8),
        ellipsoid(stripeMat, [-0.062, 0.158, 0.05], [0.018, 0.012, 0.065], [0, 0, -0.25], 8),
        ellipsoid(stripeMat, [0.062, 0.158, 0.05], [0.018, 0.012, 0.065], [0, 0, 0.25], 8)
      );
    }

    // 眼睛：虹膜 + 竖瞳 + 高光，可整体缩放眨眼。
    const eyeMat = mat(appearance.eye, { roughness: 0.22, emissive: appearance.eye, emissiveIntensity: 0.4 });
    const pupilMat = mat("#100e0d", { roughness: 0.2 });
    const glintMat = new THREE.MeshBasicMaterial({ color: "#ffffff" });
    for (const side of [-1, 1]) {
      const group = side === -1 ? this.eyeL : this.eyeR;
      group.position.set(side * 0.088, 0.032, 0.152);
      const eye = mesh(new THREE.SphereGeometry(0.056, 14, 12), eyeMat, [0, 0, 0], [0.94, 1.08, 0.52]);
      eye.castShadow = false;
      const iris = mesh(new THREE.SphereGeometry(0.036, 12, 10), mat(colorMix(appearance.eye, "#1c1410", 0.35), { roughness: 0.3 }), [0, 0, 0.026], [0.94, 1.08, 0.36]);
      iris.castShadow = false;
      const pupil = mesh(new THREE.SphereGeometry(0.03, 10, 8), pupilMat, [0, 0, 0.036], [0.36, 1.25, 0.3]);
      pupil.castShadow = false;
      const glint = mesh(new THREE.SphereGeometry(0.011, 8, 6), glintMat, [side * -0.014, 0.02, 0.046]);
      glint.castShadow = false;
      group.add(eye, iris, pupil, glint);
      const glint2 = mesh(new THREE.SphereGeometry(0.006, 6, 5), glintMat, [side * 0.012, -0.014, 0.048]);
      glint2.castShadow = false;
      const lid = ellipsoid(darkMat, [0, 0.05, 0.03], [0.058, 0.018, 0.032], [0.2, 0, 0], 8);
      lid.castShadow = false;
      group.add(glint2, lid);
      this.head.add(group);
      // 上眼睑 / 眉毛：让它看起来有表情。
      this.head.add(ellipsoid(darkMat, [side * 0.09, 0.095, 0.135], [0.045, 0.012, 0.04], [0, 0, side * -0.3], 8));
      // 胡须。
      for (let k = 0; k < 4; k++) {
        const whisker = mesh(
          new THREE.CylinderGeometry(0.0028, 0.0018, 0.18, 4),
          new THREE.MeshBasicMaterial({ color: "#fffaf0", transparent: true, opacity: 0.9 }),
          [side * 0.155, -0.05 - k * 0.014, 0.17],
          undefined,
          [0, 0, side * (Math.PI / 2 - 0.35 + k * 0.16)]
        );
        whisker.rotation.y = side * -0.25;
        whisker.castShadow = false;
        whisker.receiveShadow = false;
        this.head.add(whisker);
      }
      // 第四根更长、更平伸的胡须。
      const longWhisker = mesh(
        new THREE.CylinderGeometry(0.0026, 0.0016, 0.22, 4),
        new THREE.MeshBasicMaterial({ color: "#fffaf0", transparent: true, opacity: 0.85 }),
        [side * 0.16, -0.088, 0.165],
        undefined,
        [0, 0, side * (Math.PI / 2 - 0.06)]
      );
      longWhisker.rotation.y = side * -0.32;
      longWhisker.castShadow = false;
      longWhisker.receiveShadow = false;
      this.head.add(longWhisker);
    }

    // 耳朵（可调大，可压平）。
    const earScale = appearance.ears === "tall" ? 1.3 : 1;
    const innerMat = mat("#e9a7a4", { roughness: 0.9 });
    const makeEar = (side: -1 | 1): THREE.Group => {
      const ear = new THREE.Group();
      ear.position.set(side * 0.112, 0.13, -0.015);
      const outer = mesh(new THREE.ConeGeometry(0.082, 0.17, 4), this.furMat, [0, 0.075, 0]);
      const inside = mesh(new THREE.ConeGeometry(0.048, 0.105, 3), innerMat, [0, 0.055, 0.02]);
      inside.castShadow = false;
      // 耳朵里的浅色绒毛。
      const tuft = ellipsoid(lightMat, [0, 0.04, 0.035], [0.024, 0.052, 0.022], undefined, 8);
      tuft.castShadow = false;
      ear.add(outer, inside, tuft);
      const innerTuft = mesh(new THREE.ConeGeometry(0.014, 0.075, 4), lightMat, [0, 0.0, 0.03], undefined, [Math.PI, 0, 0]);
      innerTuft.castShadow = false;
      ear.add(innerTuft, mesh(new THREE.ConeGeometry(0.02, 0.07, 4), darkMat, [0, 0.165, -0.005], undefined, [-0.1, 0, 0]));
      ear.rotation.set(-0.08, side * 0.2, side * -0.3);
      ear.scale.setScalar(earScale);
      this.head.add(ear);
      return ear;
    };
    this.earL = makeEar(-1);
    this.earR = makeEar(1);

    this.addHeadPattern(appearance.pattern, darkMat, mat);
    this.addAccessory(appearance.accessory);

    // ---- 类魂式毛发 / 战痕细节（鬃毛、脊刺、眼窝暗影、旧伤疤） ----
    const spike = (material: THREE.Material, pos: [number, number, number], radius: number, length: number, rot: [number, number, number]): THREE.Mesh => {
      const m = mesh(new THREE.ConeGeometry(radius, length, 5), material, pos, undefined, rot);
      m.castShadow = false;
      return m;
    };
    this.torso.add(
      // 胸前鬃毛
      spike(lightMat, [-0.11, 0.63, 0.4], 0.055, 0.19, [2.5, 0, 0.25]),
      spike(lightMat, [-0.04, 0.6, 0.43], 0.06, 0.21, [2.65, 0, 0.1]),
      spike(lightMat, [0.04, 0.6, 0.43], 0.06, 0.21, [2.65, 0, -0.1]),
      spike(lightMat, [0.11, 0.63, 0.4], 0.055, 0.19, [2.5, 0, -0.25]),
      spike(lightMat, [0, 0.57, 0.44], 0.05, 0.18, [2.8, 0, 0]),
      // 肩胛 / 臀部毛簇
      spike(this.furMat, [-0.21, 0.78, 0.18], 0.05, 0.15, [0.2, 0, -1.15]),
      spike(this.furMat, [0.21, 0.78, 0.18], 0.05, 0.15, [0.2, 0, 1.15]),
      spike(this.furMat, [-0.2, 0.7, -0.3], 0.055, 0.16, [0.1, 0, -1.0]),
      spike(this.furMat, [0.2, 0.7, -0.3], 0.055, 0.16, [0.1, 0, 1.0]),
      // 脊背鬃刺
      spike(darkMat, [0, 0.89, 0.34], 0.045, 0.13, [-0.5, 0, 0]),
      spike(darkMat, [0, 0.9, 0.1], 0.05, 0.15, [-0.55, 0, 0]),
      spike(darkMat, [0, 0.89, -0.15], 0.05, 0.15, [-0.55, 0, 0]),
      spike(darkMat, [0, 0.87, -0.38], 0.045, 0.13, [-0.6, 0, 0])
    );
    this.head.add(
      spike(lightMat, [-0.185, -0.055, 0.0], 0.05, 0.16, [0, 0, 1.75]),
      spike(lightMat, [0.185, -0.055, 0.0], 0.05, 0.16, [0, 0, -1.75]),
      spike(lightMat, [-0.09, -0.15, 0.13], 0.038, 0.11, [2.9, 0, 0.25]),
      spike(lightMat, [0.09, -0.15, 0.13], 0.038, 0.11, [2.9, 0, -0.25]),
      spike(this.furMat, [0, 0.185, 0.05], 0.04, 0.12, [-0.45, 0, 0])
    );
    for (const side of [-1, 1]) {
      const socket = ellipsoid(darkMat, [side * 0.088, 0.04, 0.128], [0.085, 0.08, 0.035], undefined, 8);
      socket.castShadow = false;
      this.head.add(socket);
    }
    this.head.add(
      mesh(new THREE.BoxGeometry(0.007, 0.085, 0.012), darkMat, [-0.072, 0.085, 0.176], undefined, [0, 0, 0.55]),
      mesh(new THREE.BoxGeometry(0.007, 0.06, 0.012), darkMat, [-0.045, 0.1, 0.176], undefined, [0, 0, 0.55])
    );
    this.torso.add(
      mesh(new THREE.BoxGeometry(0.012, 0.1, 0.02), darkMat, [0.205, 0.7, -0.02], undefined, [0, 0, 0.3]),
      mesh(new THREE.BoxGeometry(0.012, 0.075, 0.02), darkMat, [0.195, 0.71, 0.08], undefined, [0, 0, 0.3])
    );
    // ---- 类魂装束：左肩铁甲 + 斜挎皮带 + 身后破布披风（基础装束，不占用配饰槽） ----
    const ironMat = mat("#4d5158", { metalness: 0.65, roughness: 0.45 });
    const leatherMat = mat("#4a3524", { roughness: 0.85 });
    const clothMat = mat("#3c2520", { roughness: 0.95 });
    this.torso.add(
      ellipsoid(ironMat, [-0.205, 0.855, 0.14], [0.115, 0.08, 0.14], [0.1, 0, 0.35], 10),
      mesh(new THREE.ConeGeometry(0.045, 0.13, 5), ironMat, [-0.25, 0.94, 0.13], undefined, [-0.3, 0, 0.6]),
      mesh(new THREE.TorusGeometry(0.245, 0.018, 5, 16), leatherMat, [0, 0.65, 0.02], [1, 1, 0.92], [Math.PI / 2, 0, 0.62])
    );
    for (const [x, z, rot] of [
      [-0.095, -0.5, 0.14],
      [0, -0.54, 0],
      [0.095, -0.5, -0.14]
    ] as const) {
      this.torso.add(mesh(new THREE.BoxGeometry(0.115, 0.36, 0.02), clothMat, [x, 0.52, z], undefined, [0.16, 0, rot]));
    }
    // 腰带 + 铜扣 + 腰包，以及第二层胸前鬃毛、腹部/脊背毛簇。
    this.torso.add(
      mesh(new THREE.TorusGeometry(0.238, 0.02, 5, 18), leatherMat, [0, 0.6, 0], [1, 0.86, 0.96], [Math.PI / 2, 0, 0]),
      mesh(new THREE.BoxGeometry(0.07, 0.055, 0.02), mat("#b08d4e", { metalness: 0.5, roughness: 0.45 }), [0, 0.6, 0.355]),
      mesh(new THREE.BoxGeometry(0.1, 0.11, 0.07), mat("#3a2c1e", { roughness: 0.9 }), [0.225, 0.56, 0.12]),
      spike(lightMat, [-0.15, 0.74, 0.3], 0.045, 0.15, [2.4, 0, 0.5]),
      spike(lightMat, [0.15, 0.74, 0.3], 0.045, 0.15, [2.4, 0, -0.5]),
      spike(lightMat, [-0.08, 0.48, 0.06], 0.04, 0.12, [2.9, 0, 0.3]),
      spike(lightMat, [0.08, 0.48, 0.06], 0.04, 0.12, [2.9, 0, -0.3]),
      spike(lightMat, [0, 0.46, -0.1], 0.045, 0.13, [2.9, 0, 0]),
      spike(darkMat, [0, 0.84, 0.24], 0.04, 0.11, [-0.4, 0, 0]),
      spike(darkMat, [0, 0.84, -0.02], 0.042, 0.12, [-0.45, 0, 0]),
      spike(darkMat, [0, 0.83, -0.26], 0.04, 0.11, [-0.5, 0, 0])
    );
    this.head.add(
      mesh(new THREE.ConeGeometry(0.012, 0.05, 4), mat("#e8e0cf", { roughness: 0.4 }), [-0.032, -0.115, 0.2], undefined, [Math.PI, 0, 0]),
      mesh(new THREE.ConeGeometry(0.012, 0.05, 4), mat("#e8e0cf", { roughness: 0.4 }), [0.032, -0.115, 0.2], undefined, [Math.PI, 0, 0])
    );
    // 眉毛毛簇、下巴胡须、鼻侧胡须垫。
    this.head.add(
      spike(lightMat, [-0.1, 0.135, 0.14], 0.03, 0.085, [0.2, 0, 0.9]),
      spike(lightMat, [0.1, 0.135, 0.14], 0.03, 0.085, [0.2, 0, -0.9]),
      spike(lightMat, [0, -0.15, 0.13], 0.032, 0.085, [2.95, 0, 0]),
      ellipsoid(lightMat, [-0.11, -0.075, 0.18], [0.05, 0.04, 0.04], [0, 0, -0.2], 8),
      ellipsoid(lightMat, [0.11, -0.075, 0.18], [0.05, 0.04, 0.04], [0, 0, 0.2], 8)
    );

    // 口香糖泡泡（只在嚼口香糖动画中出现）。
    this.bubbleMat = mat("#ffd0e6", { transparent: true, opacity: 0.84, roughness: 0.2 });
    this.bubble = mesh(new THREE.SphereGeometry(0.12, 16, 12), this.bubbleMat, [0, -0.14, 0.32], [0.001, 0.001, 0.001]);
    this.bubble.castShadow = false;
    this.bubble.visible = false;
    this.head.add(this.bubble);

    this.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.castShadow = m.castShadow !== false;
        m.receiveShadow = true;
      }
    });
  }

  private addPattern(pattern: PatternId, darkMat: THREE.Material, makeMat: typeof mat, lightMat: THREE.Material): void {
    if (pattern === "tabby") {
      // 背部 / 体侧虎斑。
      const saddle = new THREE.SphereGeometry(1, 16, 6, 0, Math.PI * 2, 0, Math.PI * 0.52);
      for (const [z, w, h] of [
        [-0.3, 0.226, 0.25],
        [-0.18, 0.236, 0.262],
        [-0.06, 0.24, 0.265],
        [0.07, 0.236, 0.26],
        [0.18, 0.224, 0.248],
        [0.28, 0.213, 0.238]
      ] as const) {
        const stripe = mesh(saddle, darkMat, [0, 0.635, z], [w * 1.01, h * 1.01, 0.022], [0.14, 0, 0]);
        stripe.castShadow = false;
        this.torso.add(stripe);
      }
      // 后腿条纹已改为直接画在腿上的环纹（见 makeHindLeg），这里不再额外贴凸起色块，避免侧面看起来像“黑刺”。
      return;
    }
    if (pattern === "solid") return;
    const isCow = pattern === "cow";
    const lightFur = lum(this.appearance.fur) > 0.55;
    const patchA = isCow ? (lightFur ? "#2f2b2a" : "#f3eadb") : "#d7893f";
    const patchB = isCow ? patchA : "#322a25";
    const matA = makeMat(patchA, { roughness: 0.9 });
    const matB = makeMat(patchB, { roughness: 0.9 });
    this.furMaterials.push(matA, matB);
    // 身体上的色块（略微凸出，避免 z-fighting）。
    const spots: [THREE.Material, number, number, number, number, number, number][] = [
      [matA, 0.15, 0.76, -0.2, 0.125, 0.115, 0.17],
      [matB, -0.16, 0.72, 0.02, 0.11, 0.13, 0.15],
      [matA, 0.04, 0.78, 0.2, 0.12, 0.09, 0.13],
      [matB, -0.14, 0.68, -0.34, 0.12, 0.14, 0.13],
      [matA, 0.17, 0.66, -0.02, 0.075, 0.12, 0.11]
    ];
    for (const [m, x, y, z, sx, sy, sz] of spots) {
      const spot = ellipsoid(m, [x, y, z], [sx, sy, sz], undefined, 10);
      spot.castShadow = false;
      this.torso.add(spot);
    }
    // 三花 / 奶牛的白围嘴由 lightMat 给出；这里补脸侧的色块。
    const facePatch = ellipsoid(matA, [0.1, 0.08, 0.1], [0.085, 0.07, 0.085], [0, 0, -0.3], 10);
    facePatch.castShadow = false;
    this.torso.add(facePatch);
  }

  private addHeadPattern(pattern: PatternId, darkMat: THREE.Material, makeMat: typeof mat): void {
    if (pattern === "tabby") {
      const stripeMat = darkMat;
      const cheekL = ellipsoid(stripeMat, [-0.155, 0.0, 0.075], [0.022, 0.06, 0.075], [0, 0, 0.3], 8);
      const cheekR = ellipsoid(stripeMat, [0.155, 0.0, 0.075], [0.022, 0.06, 0.075], [0, 0, -0.3], 8);
      cheekL.castShadow = false;
      cheekR.castShadow = false;
      this.head.add(cheekL, cheekR);
      return;
    }
    if (pattern === "solid") return;
    const isCow = pattern === "cow";
    const lightFur = lum(this.appearance.fur) > 0.55;
    const patchA = isCow ? (lightFur ? "#2f2b2a" : "#f3eadb") : "#d7893f";
    const matA = makeMat(patchA, { roughness: 0.9 });
    const patch = ellipsoid(matA, [-0.07, 0.1, 0.075], [0.1, 0.085, 0.1], [0, 0, 0.25], 10);
    patch.castShadow = false;
    this.head.add(patch);
  }

  private addAccessory(accessory: AccessoryId): void {
    if (accessory === "none") return;
    if (accessory === "collar") {
      const leather = mat("#3a2a1d", { roughness: 0.85 });
      const gold = mat("#c9a35a", { metalness: 0.7, roughness: 0.35 });
      const collar = mesh(new THREE.TorusGeometry(0.158, 0.026, 6, 18), leather, [0, 0.81, 0.35], [1, 1, 1], [Math.PI / 2 - 0.35, 0, 0]);
      const ring = mesh(new THREE.TorusGeometry(0.038, 0.008, 5, 12), gold, [0, 0.7, 0.48], undefined, [0.2, 0, 0]);
      const bell = mesh(new THREE.SphereGeometry(0.03, 10, 8), gold, [0, 0.668, 0.5]);
      this.rig.add(collar, ring, bell);
      for (let i = -1; i <= 1; i++) {
        this.rig.add(
          mesh(new THREE.ConeGeometry(0.02, 0.07, 5), gold, [i * 0.09, 0.855, 0.33 + Math.abs(i) * 0.01], undefined, [Math.PI * 0.1, 0, i * 0.5])
        );
      }
      return;
    }
    if (accessory === "strawhat") {
      const hat = new THREE.Group();
      hat.position.set(0, 0.18, -0.01);
      hat.rotation.x = -0.1;
      hat.add(mesh(new THREE.CylinderGeometry(0.31, 0.32, 0.022, 18), mat("#a98d55"), [0, 0, 0]));
      hat.add(mesh(new THREE.ConeGeometry(0.185, 0.14, 16), mat("#b99e63"), [0, 0.08, 0]));
      hat.add(mesh(new THREE.CylinderGeometry(0.192, 0.2, 0.03, 16, 1, true), mat("#6e2a23"), [0, 0.02, 0]));
      this.head.add(hat);
      return;
    }
    if (accessory === "sunglasses") {
      const black = mat("#151414", { roughness: 0.2, metalness: 0.35 });
      for (const side of [-1, 1]) {
        this.head.add(
          mesh(new THREE.BoxGeometry(0.15, 0.065, 0.022), black, [side * 0.088, 0.04, 0.205], undefined, [0, 0, side * -0.08])
        );
      }
      this.head.add(mesh(new THREE.BoxGeometry(0.06, 0.018, 0.02), black, [0, 0.048, 0.21]));
      this.eyeL.visible = false;
      this.eyeR.visible = false;
      return;
    }
    if (accessory === "backpack") {
      const bag = new THREE.Group();
      bag.position.set(0, 0.67, -0.56);
      bag.add(mesh(new THREE.BoxGeometry(0.3, 0.34, 0.14), mat("#3e6fa4"), [0, 0, 0]));
      bag.add(mesh(new THREE.BoxGeometry(0.2, 0.13, 0.035), mat("#f1c14b"), [0, -0.07, -0.085]));
      bag.add(mesh(new THREE.BoxGeometry(0.24, 0.07, 0.16), mat("#2c5076"), [0, 0.17, 0]));
      this.rig.add(bag);
      return;
    }
    if (accessory === "scarf") {
      const scarf = mat("#7e2b26", { roughness: 0.92 });
      this.rig.add(
        mesh(new THREE.TorusGeometry(0.168, 0.05, 8, 20), scarf, [0, 0.83, 0.36], [1, 1, 1], [Math.PI / 2 - 0.35, 0, 0]),
        mesh(new THREE.BoxGeometry(0.1, 0.24, 0.035), scarf, [0.09, 0.69, 0.46], undefined, [0.2, 0, 0.12]),
        mesh(new THREE.BoxGeometry(0.1, 0.02, 0.04), mat("#b99755"), [0.09, 0.585, 0.485], undefined, [0.2, 0, 0.12]),
        mesh(new THREE.BoxGeometry(0.055, 0.2, 0.03), scarf, [-0.085, 0.69, 0.47], undefined, [0.3, 0, -0.16])
      );
    }
  }

  setPose(pose: CatPose): void {
    if (this.pose === pose) return;
    this.pose = pose;
    this.poseT = 0;
  }

  flash(): void {
    this.flashT = 0.13;
  }

  /** 当前姿势，供调试/测试与第一人称爪子动画读取。 */
  get currentPose(): CatPose {
    return this.pose;
  }

  update(dt: number): void {
    this.time += dt;
    this.poseT += dt;
    const t = this.time + this.phase;
    const pose = this.pose;
    const stride = Math.sin(t * 10.5);
    const strideSlow = Math.sin(t * 6.2);

    // ---------- 每帧复位 ----------
    this.rig.position.set(0, 0, 0);
    this.rig.rotation.set(0, 0, 0);
    this.rig.scale.set(1, 1, 1);
    this.torso.position.set(0, 0, 0);
    this.torso.rotation.set(0, 0, 0);
    this.torso.scale.set(1, 1, 1);
    this.head.position.copy(HEAD_BASE);
    this.head.rotation.set(0, 0, 0);
    this.head.scale.set(1, 1, 1);
    this.mouth.scale.set(0.001, 0.001, 0.001);
    this.bubble.visible = false;
    this.earL.rotation.set(-0.08, -0.2, 0.3);
    this.earR.rotation.set(-0.08, 0.2, -0.3);
    this.legFL.rotation.set(0, 0, 0);
    this.legFR.rotation.set(0, 0, 0);
    this.legBL.rotation.set(0, 0, 0);
    this.legBR.rotation.set(0, 0, 0);
    this.tailPivot.rotation.set(TAIL_BASE_ROT_X, 0, 0);
    this.tailPivot.scale.setScalar(1);
    for (let i = 0; i < this.tailJoints.length; i++) {
      const joint = this.tailJoints[i];
      joint.rotation.set(-0.16 - (i > 3 ? 0.06 : 0), 0, 0);
      joint.scale.setScalar(1);
    }

    // ---------- 通用：呼吸、尾巴、头部小动作、眨眼、耳朵抖动 ----------
    const breathe = Math.sin(t * 2.2) * 0.012;
    this.torso.scale.set(1 + breathe * 0.7, 1 + breathe, 1 + breathe * 0.4);
    this.head.rotation.y = Math.sin(t * 0.75) * 0.09;
    this.head.rotation.x = Math.sin(t * 1.1) * 0.02;
    // 尾巴波浪：每节延迟一点。
    for (let i = 0; i < this.tailJoints.length; i++) {
      const joint = this.tailJoints[i];
      joint.position.set(0, 0, i === 0 ? 0 : -(this.appearance.tail === "short" ? 0.095 : 0.125));
      joint.rotation.y = Math.sin(t * 2.3 - i * 0.55) * (0.1 + i * 0.018);
      joint.rotation.x += Math.sin(t * 1.4 - i * 0.4) * 0.025;
    }
    // 眨眼。
    this.blinkAt -= dt;
    if (this.blinkAt <= 0) {
      this.blinkAt = 2.2 + Math.random() * 3.2;
      this.blinkT = 0.13;
    }
    if (this.blinkT > 0) {
      this.blinkT -= dt;
      this.eyeL.scale.y = 0.1;
      this.eyeR.scale.y = 0.1;
    } else {
      this.eyeL.scale.y = 1;
      this.eyeR.scale.y = 1;
    }
    // 耳朵随机抖一下。
    this.earTwitchAt -= dt;
    if (this.earTwitchAt <= 0) {
      this.earTwitchAt = 3.5 + Math.random() * 5;
      this.earTwitchT = 0.24;
    }
    if (this.earTwitchT > 0) {
      this.earTwitchT -= dt;
      this.earL.rotation.z += Math.sin(this.earTwitchT * 50) * 0.16;
    }

    const setMouth = (open: number): void => {
      this.mouth.scale.set(0.05 * open, 0.062 * open, 0.05 * open);
      this.mouth.position.set(0, -0.1, 0.205);
    };

    // ---------- 姿势 ----------
    if (pose === "walk") {
      this.legFL.rotation.x = stride * 0.62;
      this.legBR.rotation.x = stride * 0.62;
      this.legFR.rotation.x = -stride * 0.62;
      this.legBL.rotation.x = -stride * 0.62;
      this.rig.position.y = Math.abs(stride) * 0.032;
      this.torso.rotation.x = Math.sin(t * 10.5) * 0.02;
      this.rig.rotation.z = Math.sin(t * 10.5) * 0.022;
      this.head.rotation.x = 0.04 + Math.sin(t * 21) * 0.025;
      this.head.rotation.z = Math.sin(t * 10.5) * 0.02;
      for (let i = 0; i < this.tailJoints.length; i++) {
        this.tailJoints[i].rotation.y = Math.sin(t * 7 - i * 0.5) * 0.15;
      }
      this.tailPivot.rotation.x = TAIL_BASE_ROT_X + 0.18;
    } else if (pose === "sit") {
      this.rig.position.set(0, -0.06, -0.03);
      this.rig.rotation.x = -0.1;
      this.legBL.rotation.x = -1.18;
      this.legBR.rotation.x = -1.18;
      this.legFL.rotation.x = 0.08;
      this.legFR.rotation.x = 0.08;
      this.head.rotation.x -= 0.04;
      this.tailPivot.rotation.x = 0.28;
      for (let i = 0; i < this.tailJoints.length; i++) {
        this.tailJoints[i].rotation.y = Math.sin(t * 1.8 - i * 0.4) * 0.16;
      }
      this.tailPivot.rotation.y = 0.55;
    } else if (pose === "sleep") {
      this.rig.position.set(0, -0.34, -0.02);
      this.rig.rotation.z = 0.16;
      this.legFL.rotation.set(-1.3, 0, 0.2);
      this.legFR.rotation.set(-1.3, 0, -0.2);
      this.legBL.rotation.set(1.25, 0, 0.1);
      this.legBR.rotation.set(1.25, 0, -0.1);
      this.head.position.set(0, 0.78, 0.5);
      this.head.rotation.set(0.42, 0.5, 0.1);
      this.torso.scale.set(1.04, 0.94 + breathe * 1.8, 1.02);
      this.tailPivot.rotation.x = 0.1;
      for (let i = 0; i < this.tailJoints.length; i++) {
        this.tailJoints[i].rotation.y = 0.34;
        this.tailJoints[i].rotation.x = -0.05;
      }
      this.eyeL.scale.y = 0.08;
      this.eyeR.scale.y = 0.08;
    } else if (pose === "stare") {
      this.rig.position.set(0, -0.02, 0.02);
      this.rig.rotation.x = 0.06;
      this.head.position.set(0, 0.9, 0.55);
      this.head.rotation.x = -0.05;
      this.head.rotation.y = 0;
      this.legFL.rotation.x = -0.12;
      this.legFR.rotation.x = 0.1;
      this.tailPivot.rotation.x = 1.05;
      for (let i = 0; i < this.tailJoints.length; i++) {
        this.tailJoints[i].rotation.x = 0.1 + (i > 2 ? 0.14 : 0);
        this.tailJoints[i].rotation.y = Math.sin(t * 5 - i * 0.6) * 0.12;
      }
      this.earL.rotation.set(-0.1, -0.3, 0.22);
      this.earR.rotation.set(-0.1, 0.3, -0.22);
    } else if (pose === "dance") {
      const beat = Math.sin(t * 8);
      this.rig.position.y = Math.abs(beat) * 0.1;
      this.rig.rotation.z = beat * 0.14;
      this.rig.rotation.y = Math.sin(t * 4) * 0.2;
      this.head.rotation.z = beat * 0.22;
      this.head.rotation.x = -0.12 + Math.sin(t * 16) * 0.06;
      this.legFR.rotation.x = -0.95 - beat * 0.35;
      this.legFL.rotation.x = -0.4 + beat * 0.25;
      this.tailPivot.rotation.x = 0.95;
      for (let i = 0; i < this.tailJoints.length; i++) {
        this.tailJoints[i].rotation.y = beat * 0.35;
      }
      setMouth(0.5 + Math.abs(beat) * 0.4);
    } else if (pose === "talk") {
      this.head.rotation.x = -0.16 + Math.sin(t * 13) * 0.07;
      this.head.rotation.z = Math.sin(t * 6) * 0.05;
      this.rig.position.y = Math.abs(Math.sin(t * 6)) * 0.025;
      this.legFR.rotation.x = -0.75 + Math.sin(t * 9) * 0.2;
      this.tailPivot.rotation.x = 0.9;
      setMouth(0.35 + Math.abs(Math.sin(t * 12)) * 0.45);
    } else if (pose === "eat" || pose === "drink") {
      this.rig.position.set(0, -0.1, 0.02);
      this.rig.rotation.x = 0.12;
      this.head.position.set(0, 0.76, 0.52);
      this.head.rotation.x = 0.58 + Math.sin(t * 12) * 0.07;
      this.legFL.rotation.x = -0.16;
      this.legFR.rotation.x = -0.16;
      this.legBL.rotation.x = 0.16;
      this.legBR.rotation.x = 0.16;
      this.tailPivot.rotation.x = 1.05;
      this.tailPivot.rotation.y = Math.sin(t * 3) * 0.2;
      setMouth(pose === "eat" ? 0.25 + Math.abs(Math.sin(t * 12)) * 0.3 : 0.1);
    } else if (pose === "groom") {
      this.rig.position.set(0, -0.06, -0.03);
      this.rig.rotation.x = -0.1;
      this.legBL.rotation.x = -1.18;
      this.legBR.rotation.x = -1.18;
      this.legFR.rotation.x = -2.05 + Math.sin(t * 7) * 0.14;
      this.legFR.rotation.z = -0.3;
      this.head.rotation.x = 0.36 + Math.sin(t * 7) * 0.1;
      this.head.rotation.z = 0.3;
      this.tailPivot.rotation.x = 0.35;
      this.tailPivot.rotation.y = 0.5;
      for (let i = 0; i < this.tailJoints.length; i++) this.tailJoints[i].rotation.y = Math.sin(t * 2 - i * 0.4) * 0.18;
      this.mouth.scale.set(0.02, 0.01, 0.02);
    } else if (pose === "stretch") {
      const s2 = Math.min(this.poseT / 0.5, 1);
      const ease = 1 - Math.pow(1 - s2, 2);
      this.rig.position.set(0, -0.04 * ease, 0);
      this.rig.rotation.x = 0.06 * ease;
      this.torso.rotation.x = 0.16 * ease;
      this.head.position.set(0, 0.92 - 0.18 * ease, 0.56);
      this.head.rotation.x = 0.35 * ease;
      this.legFR.rotation.x = -1.25 * ease;
      this.legFL.rotation.x = -1.1 * ease;
      this.legFR.rotation.z = -0.14 * ease;
      this.legFL.rotation.z = 0.14 * ease;
      this.tailPivot.rotation.x = TAIL_BASE_ROT_X + 0.55 * ease;
      for (let i = 0; i < this.tailJoints.length; i++) this.tailJoints[i].rotation.x = -0.05 + 0.14 * ease;
    } else if (pose === "stagger") {
      this.rig.position.y = 0.015;
      this.rig.rotation.z = Math.sin(t * 38) * 0.085;
      this.rig.rotation.x = -0.14;
      this.head.rotation.z = Math.sin(t * 38) * 0.18;
      this.head.rotation.x = -0.1;
      this.earL.rotation.x = -0.75;
      this.earR.rotation.x = -0.75;
      this.flashEars();
      setMouth(0.35);
      this.tailPivot.rotation.x = 0.4;
    } else if (pose === "dead") {
      this.rig.rotation.z = -Math.PI / 2;
      this.rig.position.set(0, 0.26, 0);
      this.legFL.rotation.x = -0.45;
      this.legBR.rotation.x = 0.45;
      this.legFR.rotation.x = 0.3;
      this.legBL.rotation.x = -0.3;
      this.head.rotation.z = 0.35;
      this.eyeL.scale.y = 0.08;
      this.eyeR.scale.y = 0.08;
      this.tailPivot.rotation.x = 0.2;
      for (const joint of this.tailJoints) joint.rotation.y = 0.24;
    } else if (pose === "grapple") {
      this.rig.position.y = 0.12 + Math.abs(Math.sin(t * 18)) * 0.025;
      this.rig.rotation.x = -0.32;
      this.legFL.rotation.set(-1.35, 0, 0.18);
      this.legFR.rotation.set(-1.35, 0, -0.18);
      this.legBL.rotation.x = 0.5;
      this.legBR.rotation.x = 0.5;
      this.head.rotation.x = -0.2 + Math.sin(t * 22) * 0.07;
      this.head.rotation.z = Math.sin(t * 15) * 0.12;
      this.tailPivot.rotation.x = 1.1;
      this.tailPivot.scale.setScalar(1.14);
      for (const joint of this.tailJoints) {
        joint.rotation.y = Math.sin(t * 20) * 0.26;
        joint.scale.setScalar(1.16);
      }
      this.rig.rotation.y = Math.sin(t * 15) * 0.14;
      setMouth(0.55 + Math.abs(Math.sin(t * 22)) * 0.3);
    } else if (pose === "attack" || pose === "heavy" || pose === "crit") {
      const crit = pose === "crit";
      const heavy = pose === "heavy";
      const p = Math.min(this.poseT / (crit ? 0.3 : heavy ? 0.3 : 0.24), 1);
      const swing = Math.sin(p * Math.PI);
      const power = crit ? 1.22 : heavy ? 1.1 : 1;
      this.rig.position.y = 0.05 * swing * power;
      this.rig.position.z = 0.14 * swing * power;
      this.rig.rotation.x = -0.16 * swing;
      this.rig.rotation.y = -0.22 * swing;
      this.torso.rotation.x = -0.1 * swing;
      this.legFR.rotation.x = -1.75 * swing * power;
      this.legFR.rotation.z = -0.18 * swing;
      this.legFL.rotation.x = -0.3 * swing;
      this.legBL.rotation.x = 0.3 * swing;
      this.legBR.rotation.x = -0.15 * swing;
      this.head.rotation.x = -0.12 * swing;
      this.head.rotation.z = 0.1 * swing * (crit ? 1.6 : 1);
      this.tailPivot.rotation.x = 0.6 + 0.5 * swing;
      this.earL.rotation.x = -0.3 * swing;
      this.earR.rotation.x = -0.3 * swing;
      setMouth(0.3 + 0.5 * swing);
      if (crit) {
        this.torso.scale.set(1.04, 1.05, 1.04);
      }
    } else if (pose === "q") {
      this.head.rotation.x = -0.32 + Math.sin(t * 16) * 0.06;
      this.rig.position.y = Math.abs(Math.sin(t * 14)) * 0.05;
      this.rig.rotation.x = 0.08;
      this.earL.rotation.x = 0.2;
      this.earR.rotation.x = 0.2;
      this.legFR.rotation.x = -0.45;
      this.tailPivot.rotation.x = 1.0;
      setMouth(0.55 + Math.abs(Math.sin(t * 16)) * 0.4);
    } else if (pose === "c") {
      this.head.rotation.z = Math.sin(t * 19) * 0.16;
      this.head.rotation.x = -0.1;
      this.rig.position.y = Math.abs(Math.sin(t * 16)) * 0.045;
      this.rig.rotation.y = Math.sin(t * 19) * 0.12;
      this.legFR.rotation.x = -0.65 + Math.sin(t * 19) * 0.25;
      this.earL.rotation.x = 0.1;
      this.earR.rotation.x = 0.1;
      setMouth(0.45 + Math.abs(Math.sin(t * 19)) * 0.45);
    } else if (pose === "g") {
      const grow = Math.min(1, this.poseT / 1.05);
      this.bubble.visible = true;
      this.bubble.scale.setScalar(0.12 + grow * 1.32);
      this.bubble.position.set(0, -0.15 + grow * 0.03, 0.32 + grow * 0.08);
      this.head.rotation.x = -0.14 - grow * 0.1;
      this.head.rotation.z = Math.sin(t * 3.2) * 0.08;
      this.legFL.rotation.x = -0.55;
      this.legFR.rotation.x = -0.55;
      this.rig.position.y = Math.sin(t * 4) * 0.015;
      this.tailPivot.rotation.x = 0.9;
      this.tailPivot.rotation.y = Math.sin(t * 3.5) * 0.3;
      setMouth(0.3);
    } else if (pose === "x") {
      // 哈气：弓背、炸毛、压耳、张嘴。
      this.rig.scale.set(1.035, 1.02, 1.035);
      this.rig.position.y = 0.035;
      this.rig.rotation.x = -0.14;
      this.rig.rotation.z = Math.sin(t * 36) * 0.03;
      this.torso.rotation.x = -0.06;
      this.head.position.set(0, 0.86, 0.54);
      this.head.rotation.x = 0.08;
      this.earL.rotation.set(-0.55, -0.5, 0.9);
      this.earR.rotation.set(-0.55, 0.5, -0.9);
      this.legFL.rotation.x = -0.55;
      this.legFR.rotation.x = -0.55;
      this.legBL.rotation.x = 0.3;
      this.legBR.rotation.x = 0.3;
      this.tailPivot.scale.setScalar(1.16);
      this.tailPivot.rotation.x = 1.35;
      for (const joint of this.tailJoints) {
        joint.scale.setScalar(1.3);
        joint.rotation.x = 0.04;
        joint.rotation.y = Math.sin(t * 30) * 0.08;
      }
      setMouth(0.65 + Math.abs(Math.sin(t * 26)) * 0.35);
    }

    // 受击闪红。
    if (this.flashT > 0) {
      this.flashT = Math.max(0, this.flashT - dt);
      const lit = this.flashT > 0;
      for (const m of this.furMaterials) {
        m.emissive.setHex(lit ? 0xff3a22 : 0x000000);
        m.emissiveIntensity = lit ? 0.72 : 0;
      }
      this.bubbleMat.emissive.setHex(lit ? 0xff3a22 : 0x000000);
      this.bubbleMat.emissiveIntensity = lit ? 0.5 : 0;
    }
  }

  private flashEars(): void {
    // 仅用于把逐渐恢复的耳朵压平（避免在 stagger 中重复设置）。
    this.earL.rotation.x = Math.min(this.earL.rotation.x, -0.75);
    this.earR.rotation.x = Math.min(this.earR.rotation.x, -0.75);
  }

  dispose(): void {
    this.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.geometry.dispose();
        if (Array.isArray(m.material)) m.material.forEach((x) => x.dispose());
        else m.material.dispose();
      }
    });
  }
}

export type HumanAction = "none" | "dance" | "kick" | "give" | "laugh" | "flee" | "bless" | "red";
export type HumanAmbient = "none" | "phone" | "sweep" | "fan" | "chat";

/**
 * 写实向低多边形居民（v0.6 重做）：
 * 自然的人体比例（肩 / 胸 / 腰 / 胯、上臂 + 肘 + 前臂 + 手、大腿 / 小腿 / 鞋），
 * 五官（眉 / 眼白 + 虹膜 + 高光 / 鼻 / 嘴 / 耳 / 腮红）、衣服细节（领口 / 门襟纽扣 / 口袋 / 腰带 / 围裙 / 围裙带），
 * 7 种造型各有辨识度：纳凉大爷（马甲 + 鸭舌帽 + 眼镜 + 白胡子 + 蒲扇）、广场舞大妈（发髻 + 头花 + 耳环 + 半身裙 + 开衫）、
 * 外卖小哥（头盔 + 反光条 + 外卖箱）、快递小哥（帽子 + 挎包）、小卖部老板（围裙 + 扫把）、
 * 白衣居士（长袍 + 腰带 + 发髻 + 长须）、遛狗大叔（渔夫帽 + 马甲 + 短裤 + 运动鞋 + 斜挎包）。
 * 所有部件仍由 Three.js 基础几何体拼装，可整体替换为正式模型；不含任何真实人物肖像或主播形象。
 */
export class HumanModel {
  readonly group = new THREE.Group();
  readonly rig = new THREE.Group();
  readonly height = 2.15;
  readonly style: ResidentStyle;

  private readonly legL: THREE.Group;
  private readonly legR: THREE.Group;
  private readonly armL: THREE.Group;
  private readonly armR: THREE.Group;
  private readonly torso: THREE.Group;
  private readonly head: THREE.Group;
  private readonly eyeGroups: THREE.Group[] = [];
  private blinkAt = 2 + Math.random() * 3;
  private blinkT = 0;
  private time: number;
  private readonly phase: number;

  constructor(style: ResidentStyle, shirtColor: string, pantsColor: string) {
    this.style = style;
    this.time = 0;
    this.phase = Math.random() * 10;

    const isGrandpa = style === "grandpa";
    const isAuntie = style === "auntie";
    const isRobe = style === "whiteRobe";
    const isWalker = style === "walker";
    const isDelivery = style === "delivery";
    const isCourier = style === "courier";
    const isShop = style === "shopkeeper";

    const shirt = mat(shirtColor, { roughness: 0.88 });
    const pants = mat(pantsColor, { roughness: 0.9 });
    const skin = mat("#e9bd96", { roughness: 0.82 });
    const skinShade = mat("#d9a77e", { roughness: 0.85 });
    const shoeLeather = mat(isGrandpa ? "#4a382c" : "#2f2b28", { roughness: 0.72 });
    const sole = mat("#e6e0d4", { roughness: 0.85 });
    const sockMat = mat(isAuntie ? "#f6f1e7" : "#f2ede2", { roughness: 0.9 });
    const hairColor =
      isGrandpa || isRobe || isWalker ? "#dcd9d1" : isAuntie ? "#3a2c2a" : "#2c2420";
    const hair = mat(hairColor, { roughness: 0.95 });
    const darkLine = mat("#3a2a22", { roughness: 0.8 });
    const white = mat("#f7f3ea", { roughness: 0.85 });

    this.group.add(this.rig);

    // ------------------------------------------------------------ 腿 + 鞋
    const makeLeg = (x: number, _side: -1 | 1): THREE.Group => {
      const leg = new THREE.Group();
      leg.position.set(x, 0.9, 0);
      // 大腿与小腿（裤子；短裤/裙装的造型露出小腿皮肤）
      leg.add(ellipsoid(pants, [0, -0.1, 0], [0.092, 0.17, 0.1]));
      const bareCalf = isWalker || isAuntie || isShop || isGrandpa;
      if (isAuntie) {
        // 裙子下面露小腿 + 袜子。
        leg.add(mesh(new THREE.CapsuleGeometry(0.058, 0.32, 5, 10), skin, [0, -0.54, 0.005]));
        leg.add(mesh(new THREE.CylinderGeometry(0.062, 0.058, 0.1, 10), sockMat, [0, -0.725, 0.005]));
      } else if (isWalker || isShop) {
        // 短裤到膝盖，小腿露肤。
        leg.add(mesh(new THREE.CapsuleGeometry(0.075, 0.16, 5, 10), pants, [0, -0.24, 0]));
        leg.add(mesh(new THREE.CapsuleGeometry(0.06, 0.24, 5, 10), skin, [0, -0.56, 0.005]));
        leg.add(mesh(new THREE.CylinderGeometry(0.064, 0.06, 0.14, 10), sockMat, [0, -0.71, 0.005]));
      } else {
        // 长裤：一整条到脚踝，和袜子 / 鞋连上，不要悬空。
        leg.add(mesh(new THREE.CapsuleGeometry(0.076, 0.4, 5, 10), pants, [0, -0.44, 0]));
        leg.add(mesh(new THREE.CylinderGeometry(0.06, 0.056, 0.1, 8), sockMat, [0, -0.745, 0.005]));
      }
      void bareCalf;
      // 鞋：鞋底 + 鞋面 + 鞋尖 + 鞋带
      leg.add(mesh(new THREE.BoxGeometry(0.17, 0.06, 0.33), sole, [0, -0.87, 0.065]));
      const shoeMat = isWalker ? mat("#ece7dc", { roughness: 0.8 }) : shoeLeather;
      leg.add(ellipsoid(shoeMat, [0, -0.815, 0.075], [0.085, 0.068, 0.145]));
      leg.add(ellipsoid(shoeMat, [0, -0.83, 0.2], [0.072, 0.045, 0.055]));
      if (isWalker) {
        leg.add(mesh(new THREE.BoxGeometry(0.1, 0.012, 0.16), mat("#d85a4a", { roughness: 0.8 }), [0, -0.78, 0.12]));
      }
      this.rig.add(leg);
      return leg;
    };
    this.legL = makeLeg(-0.135, -1);
    this.legR = makeLeg(0.135, 1);

    // ------------------------------------------------------------ 躯干（按造型）
    this.torso = new THREE.Group();
    this.rig.add(this.torso);
    const torso = this.torso;

    if (isRobe) {
      // 白色长袍：上窄下宽的袍身 + 腰带 + 交领 + 垂带。
      const robeMat = mat("#f3f0e8", { roughness: 0.9 });
      torso.add(mesh(new THREE.CylinderGeometry(0.2, 0.42, 1.36, 18), robeMat, [0, 0.86, 0]));
      torso.add(mesh(new THREE.CylinderGeometry(0.205, 0.225, 0.3, 16), robeMat, [0, 1.34, 0]));
      torso.add(
        mesh(new THREE.TorusGeometry(0.212, 0.032, 8, 22), mat("#c8b58c", { roughness: 0.8 }), [0, 1.08, 0], [1, 0.84, 1], [Math.PI / 2, 0, 0])
      );
      // 交领。
      torso.add(
        mesh(new THREE.BoxGeometry(0.065, 0.42, 0.035), mat("#e5dfd0", { roughness: 0.9 }), [-0.075, 1.39, 0.17], undefined, [0, 0, 0.32]),
        mesh(new THREE.BoxGeometry(0.065, 0.42, 0.035), mat("#e5dfd0", { roughness: 0.9 }), [0.075, 1.39, 0.17], undefined, [0, 0, -0.32])
      );
      // 垂在腰侧的衣带。
      torso.add(
        mesh(new THREE.BoxGeometry(0.06, 0.44, 0.025), mat("#c8b58c", { roughness: 0.85 }), [0.16, 0.86, 0.19], undefined, [0.06, 0, 0.08]),
        mesh(new THREE.BoxGeometry(0.05, 0.38, 0.022), mat("#b8a479", { roughness: 0.85 }), [0.1, 0.88, 0.21], undefined, [0.05, 0, -0.06])
      );
    } else {
      // 衬衫 / 外套主体。
      torso.add(
        ellipsoid(shirt, [0, 1.2, 0], [0.228, 0.245, 0.155]),
        ellipsoid(shirt, [0, 1.02, 0.005], [0.19, 0.16, 0.14]),
        ellipsoid(shirt, [-0.238, 1.41, 0], [0.068, 0.064, 0.075]),
        ellipsoid(shirt, [0.238, 1.41, 0], [0.068, 0.064, 0.075])
      );
      if (isAuntie) {
        // 半身裙（盖住胯和大腿上部）+ 开衫门襟 + 项链。
        torso.add(mesh(new THREE.CylinderGeometry(0.205, 0.37, 0.62, 18), mat(pantsColor, { roughness: 0.9 }), [0, 0.62, 0]));
        torso.add(mesh(new THREE.CylinderGeometry(0.21, 0.215, 0.09, 16), mat(colorMix(pantsColor, "#3b2a2a", 0.35), { roughness: 0.85 }), [0, 0.93, 0]));
        // 裙子上的小碎花（12 朵，贴着裙面分布）。
        const petal = ["#f6e0a8", "#f3b6c2", "#fff4e6"];
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2 + (i % 2) * 0.26;
          const y = 0.42 + (i % 4) * 0.105;
          const rr = 0.37 - (y - 0.31) * (0.165 / 0.62) + 0.008;
          const dot = ellipsoid(
            mat(petal[i % 3], { roughness: 0.9 }),
            [Math.cos(a) * rr, y, Math.sin(a) * rr],
            [0.028, 0.028, 0.012],
            [0, Math.PI / 2 - a, 0],
            8
          );
          dot.castShadow = false;
          torso.add(dot);
        }
        torso.add(
          mesh(new THREE.BoxGeometry(0.045, 0.34, 0.03), mat(colorMix(shirtColor, "#fff6e6", 0.45), { roughness: 0.85 }), [-0.072, 1.2, 0.152], undefined, [0, 0, 0.04]),
          mesh(new THREE.BoxGeometry(0.045, 0.34, 0.03), mat(colorMix(shirtColor, "#fff6e6", 0.45), { roughness: 0.85 }), [0.072, 1.2, 0.152], undefined, [0, 0, -0.04])
        );
        torso.add(mesh(new THREE.TorusGeometry(0.07, 0.012, 5, 14, Math.PI), mat("#f0c14a", { roughness: 0.4, metalness: 0.35 }), [0, 1.44, 0.115], undefined, [0.35, 0, 0]));
      } else {
        torso.add(ellipsoid(pants, [0, 0.9, 0], [0.19, 0.13, 0.145]));
        torso.add(mesh(new THREE.CylinderGeometry(0.197, 0.203, 0.06, 18), mat("#3a2f27", { roughness: 0.75 }), [0, 0.99, 0.005]));
        torso.add(mesh(new THREE.BoxGeometry(0.06, 0.05, 0.025), mat("#d9b45a", { roughness: 0.4, metalness: 0.3 }), [0, 0.99, 0.152]));
      }

      if (isGrandpa) {
        // 针织马甲（前片 + 扣子）+ 衬衫翻领 + 口袋。
        const vest = mat("#8a755a", { roughness: 0.95 });
        torso.add(
          ellipsoid(vest, [0, 1.18, 0.015], [0.238, 0.225, 0.168]),
          mesh(new THREE.BoxGeometry(0.2, 0.02, 0.02), mat("#6d5b45", { roughness: 0.9 }), [-0.095, 1.25, 0.168], undefined, [0, 0, 0.45]),
          mesh(new THREE.BoxGeometry(0.2, 0.02, 0.02), mat("#6d5b45", { roughness: 0.9 }), [0.095, 1.25, 0.168], undefined, [0, 0, -0.45]),
          mesh(new THREE.BoxGeometry(0.14, 0.12, 0.025), mat("#6d5b45", { roughness: 0.9 }), [-0.1, 1.02, 0.162])
        );
        for (let i = 0; i < 3; i++) torso.add(ellipsoid(mat("#e8d7ad", { roughness: 0.5 }), [0, 1.3 - i * 0.11, 0.172], [0.015, 0.015, 0.01], undefined, 8));
        torso.add(
          mesh(new THREE.BoxGeometry(0.11, 0.07, 0.03), white, [-0.07, 1.43, 0.12], undefined, [0, 0, 0.35]),
          mesh(new THREE.BoxGeometry(0.11, 0.07, 0.03), white, [0.07, 1.43, 0.12], undefined, [0, 0, -0.35])
        );
      } else if (isDelivery) {
        // 外卖制服：反光条 + 拉链 + 侧边拼色。
        torso.add(
          mesh(new THREE.BoxGeometry(0.4, 0.055, 0.03), mat("#edf3f5", { roughness: 0.5, emissive: "#9fb6c2", emissiveIntensity: 0.18 }), [0, 1.28, 0.146]),
          mesh(new THREE.BoxGeometry(0.36, 0.045, 0.03), mat("#edf3f5", { roughness: 0.5, emissive: "#9fb6c2", emissiveIntensity: 0.18 }), [0, 1.08, 0.138]),
          mesh(new THREE.BoxGeometry(0.02, 0.46, 0.02), mat("#2c3f55", { roughness: 0.8 }), [0, 1.18, 0.155]),
          mesh(new THREE.BoxGeometry(0.08, 0.4, 0.03), mat("#2c3f55", { roughness: 0.8 }), [-0.17, 1.22, 0.085], undefined, [0, -0.6, 0]),
          mesh(new THREE.BoxGeometry(0.08, 0.4, 0.03), mat("#2c3f55", { roughness: 0.8 }), [0.17, 1.22, 0.085], undefined, [0, 0.6, 0])
        );
      } else if (isCourier) {
        // 快递制服：肩章 + 胸袋 + 斜挎包带。
        torso.add(
          mesh(new THREE.BoxGeometry(0.15, 0.06, 0.03), mat("#e8c14b", { roughness: 0.7 }), [-0.17, 1.43, 0.05]),
          mesh(new THREE.BoxGeometry(0.15, 0.06, 0.03), mat("#e8c14b", { roughness: 0.7 }), [0.17, 1.43, 0.05]),
          mesh(new THREE.BoxGeometry(0.15, 0.12, 0.025), mat(colorMix(shirtColor, "#1e2f44", 0.25), { roughness: 0.85 }), [0.11, 1.16, 0.15]),
          mesh(new THREE.BoxGeometry(0.05, 0.72, 0.03), mat("#6b4c33", { roughness: 0.85 }), [0.02, 1.2, 0.16], undefined, [0, 0, 0.72])
        );
        torso.add(mesh(new THREE.BoxGeometry(0.3, 0.24, 0.14), mat("#a97b52", { roughness: 0.9 }), [0.3, 0.95, 0.02]));
      } else if (isShop) {
        // 围裙 + 口袋 + 挂脖带。
        torso.add(
          mesh(new THREE.BoxGeometry(0.34, 0.62, 0.035), mat("#efe5d0", { roughness: 0.9 }), [0, 0.94, 0.148]),
          mesh(new THREE.BoxGeometry(0.16, 0.13, 0.03), mat("#d9cdb4", { roughness: 0.9 }), [-0.06, 0.86, 0.172]),
          mesh(new THREE.BoxGeometry(0.035, 0.36, 0.03), mat("#e3d7bf", { roughness: 0.9 }), [-0.09, 1.36, 0.14], undefined, [0.2, 0, 0.08]),
          mesh(new THREE.BoxGeometry(0.035, 0.36, 0.03), mat("#e3d7bf", { roughness: 0.9 }), [0.09, 1.36, 0.14], undefined, [0.2, 0, -0.08]),
          mesh(new THREE.BoxGeometry(0.36, 0.035, 0.03), mat("#e3d7bf", { roughness: 0.9 }), [0, 1.14, 0.152])
        );
      } else if (isWalker) {
        // 马甲 + 衬衫翻领 + 斜挎布包。
        torso.add(
          ellipsoid(mat("#7f9a6a", { roughness: 0.92 }), [0, 1.19, 0.005], [0.243, 0.215, 0.172]),
          mesh(new THREE.BoxGeometry(0.1, 0.075, 0.035), white, [-0.065, 1.43, 0.115], undefined, [0, 0, 0.35]),
          mesh(new THREE.BoxGeometry(0.1, 0.075, 0.035), white, [0.065, 1.43, 0.115], undefined, [0, 0, -0.35]),
          mesh(new THREE.BoxGeometry(0.05, 0.78, 0.028), mat("#8d7555", { roughness: 0.85 }), [0.01, 1.2, 0.162], undefined, [0, 0, 0.72]),
          mesh(new THREE.BoxGeometry(0.28, 0.26, 0.15), mat("#c9b28a", { roughness: 0.92 }), [0.32, 0.93, 0.03]),
          mesh(new THREE.BoxGeometry(0.24, 0.07, 0.16), mat("#b39a70", { roughness: 0.92 }), [0.32, 1.04, 0.03])
        );
      } else {
        // 普通衬衫 / 外套的纽扣与领口。
        for (let i = 0; i < 3; i++) torso.add(ellipsoid(mat("#f0d9a8", { roughness: 0.5 }), [0, 1.34 - i * 0.13, 0.155], [0.018, 0.018, 0.012], undefined, 8));
        torso.add(
          mesh(new THREE.BoxGeometry(0.1, 0.065, 0.035), mat(colorMix(shirtColor, "#fff6e6", 0.4), { roughness: 0.85 }), [-0.06, 1.43, 0.115], undefined, [0, 0, 0.35]),
          mesh(new THREE.BoxGeometry(0.1, 0.065, 0.035), mat(colorMix(shirtColor, "#fff6e6", 0.4), { roughness: 0.85 }), [0.06, 1.43, 0.115], undefined, [0, 0, -0.35])
        );
      }
    }

    // 脖子。
    this.rig.add(mesh(new THREE.CylinderGeometry(0.066, 0.08, 0.16, 12), skinShade, [0, 1.5, 0]));

    // ------------------------------------------------------------ 头
    this.head = new THREE.Group();
    this.head.position.set(0, 1.74, 0.015);
    this.rig.add(this.head);
    const head = this.head;
    head.add(
      ellipsoid(skin, [0, 0, 0], [0.185, 0.205, 0.18], undefined, 18),
      ellipsoid(skin, [0, -0.105, 0.04], [0.125, 0.095, 0.115], undefined, 14)
    );
    // 耳朵。
    for (const side of [-1, 1] as const) {
      head.add(
        ellipsoid(skin, [side * 0.184, -0.015, 0], [0.036, 0.062, 0.04], undefined, 10),
        ellipsoid(skinShade, [side * 0.196, -0.015, 0.012], [0.018, 0.036, 0.02], undefined, 8)
      );
    }
    // 眉毛。
    const browMat = isGrandpa || isRobe ? white : hair;
    for (const side of [-1, 1] as const) {
      head.add(
        mesh(new THREE.BoxGeometry(0.072, 0.016, 0.022), browMat, [side * 0.072, 0.074, 0.168], undefined, [0, 0, side * 0.12])
      );
    }
    // 眼睛：眼白 + 虹膜 + 瞳孔 + 高光（每只眼一个 group，便于眨眼）。
    const irisMat = mat(isRobe || isGrandpa ? "#4a3a2c" : isAuntie ? "#5a3a2c" : "#3b2a20", { roughness: 0.35 });
    for (const side of [-1, 1] as const) {
      const eye = new THREE.Group();
      eye.position.set(side * 0.07, 0.028, 0.013);
      eye.add(
        ellipsoid(white, [0, 0, 0.145], [0.035, 0.028, 0.02], undefined, 10),
        ellipsoid(irisMat, [0, 0, 0.162], [0.018, 0.019, 0.012], undefined, 8),
        ellipsoid(mat("#141110", { roughness: 0.2 }), [0, 0, 0.171], [0.008, 0.01, 0.005], undefined, 6),
        ellipsoid(mat("#ffffff", { roughness: 0.2 }), [side * -0.006, 0.007, 0.175], [0.004, 0.004, 0.003], undefined, 6)
      );
      head.add(eye);
      this.eyeGroups.push(eye);
      // 上眼睑：一条肤色弧盖住眼睛上缘；下眼睑一条浅阴影。
      head.add(
        ellipsoid(skin, [side * 0.07, 0.049, 0.163], [0.04, 0.017, 0.027], [0.28, 0, side * 0.08], 10),
        ellipsoid(skinShade, [side * 0.07, 0.006, 0.166], [0.032, 0.006, 0.02], undefined, 8)
      );
    }
    // 鼻子与嘴。
    head.add(
      ellipsoid(skinShade, [0, -0.03, 0.185], [0.03, 0.042, 0.04], undefined, 10),
      ellipsoid(skinShade, [0, -0.055, 0.195], [0.034, 0.022, 0.03], undefined, 8)
    );
    const mouthMat = mat("#a8524a", { roughness: 0.7 });
    if (!isGrandpa && !isRobe) {
      // 微笑唇：上唇 + 下唇弧线（比一个椭圆嘴巴更自然）。
      head.add(ellipsoid(mouthMat, [0, -0.1, 0.161], [0.036, 0.009, 0.018], undefined, 10));
      const smile = mesh(new THREE.TorusGeometry(0.036, 0.0065, 6, 12, Math.PI), mouthMat, [0, -0.1, 0.168], [1, 0.55, 1], [0, 0, Math.PI]);
      smile.castShadow = false;
      head.add(smile);
      if (isAuntie) {
        head.add(ellipsoid(mat("#d8586a", { roughness: 0.5 }), [0, -0.092, 0.169], [0.032, 0.009, 0.013], undefined, 8));
      }
    }
    // 腮红。
    if (isAuntie) {
      for (const side of [-1, 1] as const) head.add(ellipsoid(mat("#f2b3a4", { roughness: 0.9 }), [side * 0.115, -0.04, 0.125], [0.04, 0.03, 0.02], undefined, 8));
    }

    // 头发 / 帽子 / 胡须，按造型。
    // 发际线只盖到额头（theta ≤ 0.38π），不会再像锅盖一样压住眼睛和眉毛。
    const hairCap = (radius: number, thetaLen = Math.PI * 0.38): THREE.Mesh =>
      mesh(new THREE.SphereGeometry(radius, 18, 12, 0, Math.PI * 2, 0, thetaLen), hair, [0, 0.03, -0.032]);
    const hairBack = (scaleX = 0.183): THREE.Mesh =>
      ellipsoid(hair, [0, 0.015, -0.095], [scaleX, 0.155, 0.095], undefined, 12);
    if (isRobe) {
      head.add(
        hairCap(0.196),
        hairBack(),
        ellipsoid(hair, [0, 0.27, -0.02], [0.08, 0.075, 0.08], undefined, 12)
      );
      // 发簪。
      const pin = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.34, 6), mat("#c9a86a", { roughness: 0.4, metalness: 0.3 }), [0, 0.275, -0.02]);
      pin.rotation.z = Math.PI / 2 - 0.15;
      head.add(pin);
      // 长眉、长须。
      head.add(
        mesh(new THREE.BoxGeometry(0.11, 0.02, 0.03), white, [-0.072, 0.085, 0.165], undefined, [0, 0, -0.25]),
        mesh(new THREE.BoxGeometry(0.11, 0.02, 0.03), white, [0.072, 0.085, 0.165], undefined, [0, 0, 0.25]),
        ellipsoid(white, [0, -0.235, 0.09], [0.085, 0.115, 0.062], undefined, 14),
        ellipsoid(white, [-0.055, -0.09, 0.155], [0.06, 0.022, 0.03], undefined, 8),
        ellipsoid(white, [0.055, -0.09, 0.155], [0.06, 0.022, 0.03], undefined, 8)
      );
    } else if (isGrandpa) {
      // 白鬓角 + 白胡子 + 眼镜 + 鸭舌帽。
      head.add(
        ellipsoid(hair, [-0.165, 0.02, -0.04], [0.055, 0.09, 0.09], undefined, 10),
        ellipsoid(hair, [0.165, 0.02, -0.04], [0.055, 0.09, 0.09], undefined, 10),
        ellipsoid(white, [0, -0.165, 0.1], [0.105, 0.07, 0.07], undefined, 14),
        ellipsoid(white, [-0.05, -0.085, 0.16], [0.06, 0.022, 0.03], undefined, 8),
        ellipsoid(white, [0.05, -0.085, 0.16], [0.06, 0.022, 0.03], undefined, 8)
      );
      // 眼镜：两个圆框 + 鼻梁 + 镜腿。
      const frame = mat("#2c2622", { roughness: 0.4, metalness: 0.3 });
      for (const side of [-1, 1] as const) {
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.008, 6, 18), frame);
        rim.position.set(side * 0.07, 0.03, 0.182);
        head.add(rim);
        head.add(mesh(new THREE.BoxGeometry(0.012, 0.012, 0.12), frame, [side * 0.185, 0.04, 0.1]));
      }
      head.add(mesh(new THREE.BoxGeometry(0.032, 0.01, 0.012), frame, [0, 0.036, 0.185]));
      // 鸭舌帽。
      head.add(
        mesh(new THREE.CylinderGeometry(0.196, 0.208, 0.085, 18), mat("#6f665b", { roughness: 0.9 }), [0, 0.195, 0]),
        mesh(new THREE.SphereGeometry(0.2, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.42), mat("#6f665b", { roughness: 0.9 }), [0, 0.185, 0]),
        mesh(new THREE.BoxGeometry(0.24, 0.022, 0.15), mat("#5d554b", { roughness: 0.9 }), [0, 0.16, 0.2])
      );
    } else if (isAuntie) {
      // 发髻 + 头花 + 耳环（两侧鬓发）。
      head.add(
        hairCap(0.198),
        hairBack(0.19),
        ellipsoid(hair, [-0.158, 0.02, -0.01], [0.045, 0.085, 0.075], undefined, 10),
        ellipsoid(hair, [0.158, 0.02, -0.01], [0.045, 0.085, 0.075], undefined, 10),
        ellipsoid(hair, [0, 0.235, -0.075], [0.115, 0.105, 0.105], undefined, 12),
        ellipsoid(mat("#f0627f", { roughness: 0.8 }), [0.13, 0.14, 0.09], [0.05, 0.05, 0.04], undefined, 8),
        ellipsoid(mat("#f8d35e", { roughness: 0.8 }), [0.13, 0.14, 0.125], [0.022, 0.022, 0.022], undefined, 8)
      );
      const gold = mat("#f0c14a", { roughness: 0.35, metalness: 0.4 });
      for (const side of [-1, 1] as const) head.add(ellipsoid(gold, [side * 0.188, -0.085, 0.02], [0.02, 0.036, 0.02], undefined, 8));
    } else if (isDelivery) {
      // 外卖头盔（顶部 + 后脑壳 + 盔檐，不遮眼睛）。
      const yellow = mat("#f0b429", { roughness: 0.5 });
      head.add(
        mesh(new THREE.SphereGeometry(0.208, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.4), yellow, [0, 0.065, -0.01]),
        ellipsoid(yellow, [0, 0.02, -0.065], [0.21, 0.2, 0.165], undefined, 14),
        mesh(new THREE.BoxGeometry(0.28, 0.025, 0.16), yellow, [0, 0.105, 0.19]),
        mesh(new THREE.TorusGeometry(0.209, 0.022, 6, 22), mat("#2c3f55", { roughness: 0.7 }), [0, 0.06, -0.02], [1, 1, 1], [Math.PI / 2, 0, 0]),
        mesh(new THREE.BoxGeometry(0.02, 0.16, 0.02), darkLine, [0.176, -0.02, 0.02], undefined, [0, 0, -0.2]),
        mesh(new THREE.BoxGeometry(0.02, 0.16, 0.02), darkLine, [-0.176, -0.02, 0.02], undefined, [0, 0, 0.2])
      );
    } else if (isCourier) {
      // 快递帽 + 帽徽 + 后脑短发。
      head.add(
        hairCap(0.196),
        hairBack(),
        mesh(new THREE.CylinderGeometry(0.196, 0.205, 0.1, 18), mat("#2f5f99", { roughness: 0.85 }), [0, 0.18, 0]),
        mesh(new THREE.BoxGeometry(0.25, 0.022, 0.14), mat("#28507f", { roughness: 0.85 }), [0, 0.135, 0.19]),
        ellipsoid(mat("#e8c14b", { roughness: 0.5 }), [0, 0.18, 0.2], [0.03, 0.03, 0.012], undefined, 8)
      );
    } else if (isWalker) {
      // 渔夫帽 + 白鬓角。
      const hatMat = mat("#6f8f5e", { roughness: 0.9 });
      head.add(
        hairCap(0.194),
        ellipsoid(hair, [-0.168, 0.0, -0.03], [0.05, 0.08, 0.08], undefined, 10),
        ellipsoid(hair, [0.168, 0.0, -0.03], [0.05, 0.08, 0.08], undefined, 10),
        mesh(new THREE.CylinderGeometry(0.185, 0.235, 0.15, 18), hatMat, [0, 0.185, 0]),
        mesh(new THREE.CylinderGeometry(0.31, 0.33, 0.03, 20), hatMat, [0, 0.115, 0.01]),
        mesh(new THREE.CylinderGeometry(0.238, 0.24, 0.04, 18), mat("#b9925a", { roughness: 0.85 }), [0, 0.15, 0])
      );
    } else {
      // 小卖部老板：短发 + 小胡子 + 耳朵上的烟（不点燃，搞笑的）→ 改成头巾。
      head.add(
        hairCap(0.194),
        ellipsoid(hair, [0, 0.02, -0.09], [0.185, 0.16, 0.1], undefined, 12),
        ellipsoid(mouthMat, [0, -0.085, 0.163], [0.06, 0.022, 0.03], undefined, 10),
        // 头巾 + 侧边打结。
        mesh(new THREE.CylinderGeometry(0.19, 0.203, 0.07, 18), mat("#d9c9a8", { roughness: 0.9 }), [0, 0.155, -0.005]),
        ellipsoid(mat("#d9c9a8", { roughness: 0.9 }), [0.166, 0.16, -0.055], [0.036, 0.03, 0.032], undefined, 8),
        ellipsoid(mat("#c9b795", { roughness: 0.9 }), [0.19, 0.125, -0.07], [0.026, 0.045, 0.022], [0.2, 0, -0.4], 8)
      );
    }

    // ------------------------------------------------------------ 手臂 + 手持物
    const sleeveMat = isRobe ? mat("#f3f0e8", { roughness: 0.9 }) : isGrandpa || isAuntie || isWalker ? shirt : shirt;
    const makeArm = (x: number, side: -1 | 1): THREE.Group => {
      const arm = new THREE.Group();
      arm.position.set(x, 1.4, 0);
      // 上臂
      arm.add(mesh(new THREE.CapsuleGeometry(isRobe ? 0.078 : 0.056, 0.22, 5, 10), sleeveMat, [0, -0.15, 0]));
      // 肘
      arm.add(ellipsoid(sleeveMat, [0, -0.3, 0], [0.056, 0.056, 0.056], undefined, 10));
      // 前臂（略微向前弯，让站姿不僵硬）
      const forearm = new THREE.Group();
      forearm.position.set(0, -0.31, 0);
      forearm.rotation.x = -0.3;
      forearm.add(
        mesh(new THREE.CapsuleGeometry(isRobe ? 0.07 : 0.046, 0.22, 5, 10), isRobe ? sleeveMat : isShop || isDelivery || isCourier ? sleeveMat : skin, [0, -0.12, 0]),
        // 手掌 + 并拢的手指 + 拇指（比一个肉球更像手）。
        ellipsoid(skin, [0, -0.265, 0.012], [0.048, 0.055, 0.04], undefined, 10),
        ellipsoid(skin, [-0.023, -0.33, 0.024], [0.0135, 0.042, 0.017], [0.14, 0, 0.05], 8),
        ellipsoid(skin, [0, -0.338, 0.028], [0.0135, 0.046, 0.017], [0.14, 0, 0], 8),
        ellipsoid(skin, [0.023, -0.33, 0.024], [0.0135, 0.042, 0.017], [0.14, 0, -0.05], 8),
        ellipsoid(skin, [-0.052, -0.272, 0.04], [0.015, 0.034, 0.019], [0.28, 0, 0.55], 8)
      );
      // 卷起的袖口 / 罗纹袖口。
      if (!isRobe) {
        forearm.add(mesh(new THREE.TorusGeometry(0.056, 0.016, 5, 14), mat(shirtColor, { roughness: 0.9 }), [0, -0.02, 0], undefined, [Math.PI / 2, 0, 0]));
      }
      arm.add(forearm);

      // 手持物（只挂在右手上）。
      if (side === 1) {
        if (isGrandpa) {
          const fan = new THREE.Group();
          fan.position.set(0, -0.34, 0.02);
          const stick = mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.3, 6), mat("#8f6a3f", { roughness: 0.85 }), [0, 0, 0.05], undefined, [Math.PI / 2, 0, 0]);
          const disc = mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.018, 16), mat("#d8b16e", { roughness: 0.9 }), [0, 0.0, 0.28], undefined, [Math.PI / 2, 0, 0]);
          const edge = mesh(new THREE.TorusGeometry(0.23, 0.012, 5, 18), mat("#b98c4e", { roughness: 0.9 }), [0, 0, 0.28]);
          fan.add(stick, disc, edge);
          forearm.add(fan);
        } else if (isShop) {
          const broom = new THREE.Group();
          broom.position.set(0, -0.3, 0.02);
          broom.add(mesh(new THREE.CylinderGeometry(0.02, 0.022, 1.3, 6), mat("#8b6a42", { roughness: 0.9 }), [0, 0, 0]));
          broom.add(mesh(new THREE.BoxGeometry(0.34, 0.16, 0.1), mat("#c9a25f", { roughness: 0.95 }), [0, -0.66, 0.02]));
          forearm.add(broom);
        } else if (isDelivery || isCourier) {
          forearm.add(mesh(new THREE.BoxGeometry(0.06, 0.115, 0.016), mat("#20262b", { roughness: 0.3 }), [0, -0.31, 0.06]));
        } else if (isWalker) {
          forearm.add(
            mesh(new THREE.TorusGeometry(0.05, 0.015, 6, 16), mat("#b94a3a", { roughness: 0.8 }), [-0.01, -0.3, 0.05], undefined, [0, Math.PI / 2, 0]),
            mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.26, 6), mat("#b94a3a", { roughness: 0.85 }), [-0.06, -0.43, 0.05], undefined, [0.1, 0, 0.15])
          );
        } else if (isAuntie) {
          // 拿着一条红绸扇的扇骨。
          forearm.add(
            mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 6), mat("#b33a3a", { roughness: 0.85 }), [0, -0.34, 0.1], undefined, [Math.PI / 2, 0, 0]),
            mesh(new THREE.BoxGeometry(0.26, 0.02, 0.24), mat("#e2545a", { roughness: 0.85 }), [0, -0.34, 0.3], undefined, [0.4, 0, 0])
          );
        }
      }
      arm.rotation.z = side * 0.1;
      this.rig.add(arm);
      return arm;
    };
    this.armL = makeArm(-0.265, -1);
    this.armR = makeArm(0.265, 1);

    this.group.scale.setScalar(style === "auntie" ? 0.95 : style === "walker" ? 1.02 : 1);
  }

  update(dt: number, locomotion: "idle" | "walk", action: HumanAction, actionT: number, ambient: HumanAmbient = "none"): void {
    this.time += dt;
    const t = this.time + this.phase;
    const s = Math.sin(t * 8.5);

    this.rig.position.set(0, 0, 0);
    this.rig.rotation.set(0, 0, 0);
    this.head.rotation.set(0, 0, 0);
    this.armL.rotation.set(0, 0, -0.1);
    this.armR.rotation.set(0, 0, 0.1);
    this.legL.rotation.set(0, 0, 0);
    this.legR.rotation.set(0, 0, 0);
    this.torso.rotation.set(0, 0, 0);

    this.head.rotation.y = Math.sin(t * 0.7) * 0.14;
    this.head.rotation.x = Math.sin(t * 1.1) * 0.025;
    this.rig.position.y = Math.sin(t * 2) * 0.008;

    // 眨眼：眼 groups 竖向压扁 0.16 秒。
    this.blinkAt -= dt;
    if (this.blinkAt <= 0) {
      this.blinkAt = 2.4 + Math.random() * 3.4;
      this.blinkT = 0.16;
    }
    let eyeOpen = 1;
    if (this.blinkT > 0) {
      this.blinkT -= dt;
      eyeOpen = 0.14;
    }
    for (const eye of this.eyeGroups) eye.scale.y = eyeOpen;
    // 身体轻微重心转移。
    this.rig.rotation.z = Math.sin(t * 0.9) * 0.008;

    if (locomotion === "walk") {
      this.legL.rotation.x = s * 0.6;
      this.legR.rotation.x = -s * 0.6;
      this.armL.rotation.x = -s * 0.42;
      this.armR.rotation.x = s * 0.42;
      this.rig.position.y = Math.abs(s) * 0.035;
      this.rig.rotation.z = Math.sin(t * 8.5) * 0.025;
    } else if (ambient === "phone") {
      this.armR.rotation.x = -1.4;
      this.armR.rotation.z = 0.26;
      this.armL.rotation.x = -0.25;
      this.head.rotation.x = 0.3 + Math.sin(t * 2.2) * 0.03;
      this.torso.rotation.x = 0.05;
    } else if (ambient === "sweep") {
      const sweep = Math.sin(t * 3.8);
      this.armR.rotation.x = -0.72 + sweep * 0.22;
      this.armR.rotation.z = 0.34 + sweep * 0.24;
      this.armL.rotation.x = -0.35;
      this.armL.rotation.z = -0.16;
      this.torso.rotation.y = sweep * 0.16;
      this.head.rotation.x = 0.16;
      this.head.rotation.y = sweep * 0.22;
    } else if (ambient === "fan") {
      const fan = Math.sin(t * 3.2);
      this.armR.rotation.x = -0.95;
      this.armR.rotation.z = 0.2 + fan * 0.28;
      this.head.rotation.y = Math.sin(t * 0.5) * 0.24;
    } else if (ambient === "chat") {
      this.armL.rotation.x = -0.5 + Math.sin(t * 2.6) * 0.25;
      this.armL.rotation.z = -0.3;
      this.armR.rotation.x = -0.35 + Math.sin(t * 2.2 + 1) * 0.2;
      this.head.rotation.y = Math.sin(t * 1.3) * 0.25;
    }

    if (action === "dance") {
      const beat = Math.sin(t * 7.5);
      this.rig.rotation.z = beat * 0.13;
      this.rig.position.y = Math.abs(beat) * 0.055;
      this.armL.rotation.z = -2.25 + beat * 0.25;
      this.armR.rotation.z = 2.25 + beat * 0.25;
      this.armL.rotation.x = -0.2;
      this.armR.rotation.x = -0.2;
      this.legL.rotation.x = beat * 0.22;
      this.legR.rotation.x = -beat * 0.22;
      this.head.rotation.z = beat * 0.16;
    } else if (action === "kick") {
      const kick = Math.sin(Math.min(actionT / 0.45, 1) * Math.PI);
      this.legR.rotation.x = -1.45 * kick;
      this.legL.rotation.x = 0.25 * kick;
      this.rig.rotation.x = -0.2 * kick;
      this.armL.rotation.x = -0.9 * kick;
      this.armR.rotation.x = -0.9 * kick;
    } else if (action === "give") {
      const hold = Math.min(actionT / 0.25, 1);
      this.armR.rotation.x = -1.35 * hold;
      this.armL.rotation.x = -0.35 * hold;
      this.head.rotation.x = 0.12 * hold;
    } else if (action === "laugh") {
      const bounce = Math.abs(Math.sin(t * 10));
      this.rig.position.y = bounce * 0.07;
      this.head.rotation.x = -0.25 - bounce * 0.1;
      this.torso.rotation.x = -0.08;
      this.armL.rotation.x = -0.7;
      this.armR.rotation.x = -0.7;
    } else if (action === "flee") {
      const run = Math.sin(t * 18);
      this.legL.rotation.x = run * 0.9;
      this.legR.rotation.x = -run * 0.9;
      this.armL.rotation.x = -run * 0.6;
      this.armR.rotation.x = run * 0.6;
      this.rig.rotation.x = -0.16;
      this.rig.position.y = Math.abs(run) * 0.05;
    } else if (action === "bless") {
      this.armR.rotation.x = -1.4;
      this.armR.rotation.z = 0.2;
      this.head.rotation.x = Math.sin(actionT * 3) * 0.08;
      this.armL.rotation.x = -0.25;
    } else if (action === "red") {
      const q = Math.sin(t * 16) * 0.08;
      this.head.rotation.z = q;
      this.armL.rotation.z = -0.6;
      this.armR.rotation.z = 0.6;
      this.armL.rotation.x = -0.35;
      this.armR.rotation.x = -0.35;
      this.rig.position.y = Math.abs(Math.sin(t * 12)) * 0.035;
    }
  }

  dispose(): void {
    this.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.geometry.dispose();
        if (Array.isArray(m.material)) m.material.forEach((x) => x.dispose());
        else m.material.dispose();
      }
    });
  }
}

export type DogPose = "idle" | "walk" | "sit" | "bark";

/**
 * 遛狗大叔脚边的低多边形小柯基（原创程序化占位）。
 */
export class DogModel {
  readonly group = new THREE.Group();
  private readonly rig = new THREE.Group();
  readonly height = 0.78;
  private readonly head = new THREE.Group();
  private readonly legFL = new THREE.Group();
  private readonly legFR = new THREE.Group();
  private readonly legBL = new THREE.Group();
  private readonly legBR = new THREE.Group();
  private readonly tail = new THREE.Group();
  private readonly mouth: THREE.Mesh;
  private readonly tongue: THREE.Mesh;
  private time = 0;
  private readonly phase = Math.random() * Math.PI * 2;
  private pose: DogPose = "idle";
  private poseT = 0;

  constructor() {
    const fur = mat("#d18f4d", { roughness: 0.9 });
    const light = mat("#f6ead7", { roughness: 0.9 });
    this.group.add(this.rig);
    const contact = new THREE.Mesh(
      new THREE.CircleGeometry(0.3, 14),
      new THREE.MeshBasicMaterial({ color: "#1e2c1c", transparent: true, opacity: 0.2, depthWrite: false })
    );
    contact.rotation.x = -Math.PI / 2;
    contact.position.y = 0.015;
    contact.renderOrder = 1;
    this.group.add(contact);
    this.rig.add(
      ellipsoid(fur, [0, 0.36, -0.02], [0.15, 0.145, 0.3]),
      ellipsoid(light, [0, 0.33, 0.11], [0.105, 0.11, 0.2]),
      // 胸口的蓬松白毛围脖。
      ellipsoid(light, [0, 0.4, 0.27], [0.105, 0.095, 0.085]),
      ellipsoid(light, [0, 0.35, 0.32], [0.085, 0.075, 0.07]),
      ellipsoid(light, [0, 0.3, 0.02], [0.09, 0.07, 0.2])
    );
    this.head.position.set(0, 0.56, 0.3);
    this.rig.add(this.head);
    this.head.add(
      ellipsoid(fur, [0, 0, 0], [0.115, 0.105, 0.11]),
      // 白色口鼻 + 额头白线 + 腮帮毛。
      ellipsoid(light, [0, -0.025, 0.09], [0.062, 0.05, 0.08]),
      ellipsoid(light, [0, 0.07, 0.075], [0.022, 0.05, 0.03]),
      ellipsoid(light, [-0.1, -0.03, 0.0], [0.045, 0.055, 0.05], [0, 0, 0.4]),
      ellipsoid(light, [0.1, -0.03, 0.0], [0.045, 0.055, 0.05], [0, 0, -0.4]),
      ellipsoid(mat("#2b2420", { roughness: 0.4 }), [0, -0.005, 0.165], [0.022, 0.018, 0.016], undefined, 8)
    );
    for (const side of [-1, 1]) {
      const ear = mesh(new THREE.ConeGeometry(0.062, 0.155, 4), fur, [side * 0.078, 0.115, 0.0], undefined, [0, 0, side * -0.22]);
      const earIn = mesh(new THREE.ConeGeometry(0.034, 0.095, 4), mat("#e4a99c", { roughness: 0.85 }), [side * 0.075, 0.115, 0.032], undefined, [0, 0, side * -0.22]);
      earIn.castShadow = false;
      this.head.add(ear, earIn);
      // 眼白 + 虹膜 + 高光 + 小眉毛。
      this.head.add(
        ellipsoid(mat("#f7f2e8", { roughness: 0.5 }), [side * 0.06, 0.025, 0.094], [0.025, 0.024, 0.018], undefined, 8),
        ellipsoid(mat("#2b1d14", { roughness: 0.3 }), [side * 0.06, 0.025, 0.105], [0.015, 0.016, 0.01], undefined, 8),
        ellipsoid(mat("#ffffff", { roughness: 0.2 }), [side * 0.06 - 0.006, 0.033, 0.11], [0.004, 0.004, 0.003], undefined, 6),
        ellipsoid(light, [side * 0.055, 0.073, 0.07], [0.024, 0.011, 0.02], [0, 0, side * -0.2], 8)
      );
    }
    this.mouth = ellipsoid(mat("#4d2224", { roughness: 0.7 }), [0, -0.055, 0.13], [0.001, 0.001, 0.001], undefined, 8);
    this.head.add(this.mouth);
    this.tongue = ellipsoid(mat("#ef8d9b", { roughness: 0.6 }), [0, -0.07, 0.15], [0.001, 0.001, 0.001], undefined, 8);
    this.head.add(this.tongue);

    const makeLeg = (x: number, z: number, front: boolean): THREE.Group => {
      const leg = new THREE.Group();
      leg.position.set(x, front ? 0.28 : 0.3, z);
      leg.add(mesh(new THREE.CapsuleGeometry(0.042, 0.16, 4, 8), fur, [0, -0.1, 0]));
      // 白袜子 + 爪子 + 脚趾。
      leg.add(ellipsoid(light, [0, -0.17, 0.01], [0.046, 0.07, 0.05]));
      leg.add(ellipsoid(light, [0, -0.22, 0.02], [0.052, 0.04, 0.068]));
      for (const tx of [-0.022, 0, 0.022]) {
        leg.add(ellipsoid(light, [tx, -0.225, 0.078], [0.018, 0.02, 0.028], undefined, 8));
      }
      this.rig.add(leg);
      return leg;
    };
    this.legFL = makeLeg(-0.085, 0.19, true);
    this.legFR = makeLeg(0.085, 0.19, true);
    this.legBL = makeLeg(-0.095, -0.2, false);
    this.legBR = makeLeg(0.095, -0.2, false);

    this.tail.position.set(0, 0.46, -0.28);
    this.rig.add(this.tail);
    this.tail.add(
      ellipsoid(fur, [0, 0.05, -0.03], [0.045, 0.09, 0.05]),
      ellipsoid(light, [0, 0.115, -0.045], [0.038, 0.05, 0.042])
    );

    // 红项圈 + 金色小铃铛。
    const collar = mesh(new THREE.TorusGeometry(0.1, 0.018, 5, 14), mat("#d84a3d"), [0, 0.48, 0.24], [1, 1, 1], [1.15, 0, 0]);
    this.rig.add(collar);
    this.rig.add(ellipsoid(mat("#f0c14a", { roughness: 0.35, metalness: 0.35 }), [0, 0.42, 0.32], [0.026, 0.03, 0.026], undefined, 10));
  }

  setPose(pose: DogPose): void {
    if (this.pose === pose) return;
    this.pose = pose;
    this.poseT = 0;
  }

  update(dt: number): void {
    this.time += dt;
    this.poseT += dt;
    const t = this.time + this.phase;
    const s = Math.sin(t * 12);
    this.rig.position.set(0, 0, 0);
    this.rig.rotation.set(0, 0, 0);
    this.head.rotation.set(0, 0, 0);
    this.legFL.rotation.set(0, 0, 0);
    this.legFR.rotation.set(0, 0, 0);
    this.legBL.rotation.set(0, 0, 0);
    this.legBR.rotation.set(0, 0, 0);
    this.tail.rotation.set(0, 0, 0);
    this.mouth.scale.set(0.001, 0.001, 0.001);
    this.tongue.scale.set(0.001, 0.001, 0.001);

    this.rig.position.y = Math.sin(t * 2.4) * 0.008;
    this.head.rotation.y = Math.sin(t * 0.9) * 0.16;
    this.tail.rotation.z = Math.sin(t * 9) * 0.5;

    if (this.pose === "walk") {
      this.legFL.rotation.x = s * 0.65;
      this.legBR.rotation.x = s * 0.65;
      this.legFR.rotation.x = -s * 0.65;
      this.legBL.rotation.x = -s * 0.65;
      this.rig.position.y = Math.abs(s) * 0.03;
      this.head.rotation.x = Math.sin(t * 24) * 0.04;
      this.tail.rotation.z = Math.sin(t * 8) * 0.4;
    } else if (this.pose === "sit") {
      this.rig.position.set(0, -0.1, -0.02);
      this.rig.rotation.x = -0.18;
      this.legBL.rotation.x = -1.1;
      this.legBR.rotation.x = -1.1;
      this.head.rotation.x = -0.08;
    } else if (this.pose === "bark") {
      const b = Math.abs(Math.sin(t * 14));
      this.head.rotation.x = -0.32 - b * 0.12;
      this.rig.position.y = b * 0.035;
      this.mouth.scale.set(0.055, 0.06 * b, 0.05);
      this.tongue.scale.set(0.028, 0.07 * b, 0.03);
      this.tail.rotation.z = Math.sin(t * 16) * 0.6;
    } else {
      this.head.rotation.x = 0.04 + Math.sin(t * 1.6) * 0.03;
      this.tail.rotation.z = Math.sin(t * 7) * 0.35;
    }
  }

  dispose(): void {
    this.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.geometry.dispose();
        if (Array.isArray(m.material)) m.material.forEach((x) => x.dispose());
        else m.material.dispose();
      }
    });
  }
}
