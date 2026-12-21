import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { CatModel, DogModel, HumanModel } from "../client/src/garden/models";
import { DEFAULT_APPEARANCE } from "../client/src/garden/content";

const STYLES = ["grandpa", "auntie", "delivery", "courier", "shopkeeper", "whiteRobe", "walker"] as const;

function countMeshes(root: THREE.Object3D): number {
  let count = 0;
  root.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) count++;
  });
  return count;
}

function bounds(root: THREE.Object3D): THREE.Box3 {
  root.updateMatrixWorld(true);
  return new THREE.Box3().setFromObject(root);
}

describe("v0.6 角色建模（居民 / 猫 / 柯基）", () => {
  it("7 种居民模型都有完整的头 / 躯干 / 四肢细节，站在地面上且身高合理", () => {
    for (const style of STYLES) {
      const model = new HumanModel(style, "#e58a9a", "#7a3d45");
      const meshes = countMeshes(model.group);
      const box = bounds(model.group);
      expect(meshes, `${style} mesh count`).toBeGreaterThanOrEqual(55);
      // 鞋底贴地（不悬空），头顶在 1.95–2.25m 之间。
      expect(box.min.y, `${style} min y`).toBeGreaterThan(-0.06);
      expect(box.min.y, `${style} min y`).toBeLessThan(0.06);
      expect(box.max.y, `${style} max y`).toBeGreaterThan(1.9);
      expect(box.max.y, `${style} max y`).toBeLessThan(2.3);
      // 所有顶点都是有限数（防止几何体出现 NaN）。
      const pos = new THREE.Vector3();
      model.group.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!m.isMesh) return;
        m.geometry.computeBoundingBox();
        m.geometry.boundingBox?.getCenter(pos);
        expect(Number.isFinite(pos.x) && Number.isFinite(pos.y) && Number.isFinite(pos.z)).toBe(true);
      });
    }
  });

  it("居民动画（走路 / 手机 / 扫地 / 扇扇子 / 跳舞 / 踢人 / 跑 / 合掌）不会出错", () => {
    for (const style of STYLES) {
      const model = new HumanModel(style, "#d0a060", "#445566");
      for (const ambient of ["none", "phone", "sweep", "fan", "chat"] as const) {
        model.update(0.016, "idle", "none", 0.2, ambient);
      }
      for (const action of ["dance", "kick", "give", "laugh", "flee", "bless", "red"] as const) {
        model.update(0.016, "walk", action, 0.25, "none");
      }
      const box = bounds(model.group);
      expect(box.max.y).toBeLessThan(2.6);
      expect(box.min.y).toBeGreaterThan(-0.6);
    }
  });

  it("猫模型（4 种花纹 + 配饰）细节更丰富：脚趾 / 胸口围脖 / 颊毛 / 尾尖绒毛 / 耳内绒毛", () => {
    const variants = [
      { pattern: "tabby", accessory: "none", tail: "long", ears: "normal", fur: "#c98a52", eye: "#e0b23c" },
      { pattern: "cow", accessory: "collar", tail: "short", ears: "tall", fur: "#3a3632", eye: "#8fbf58" },
      { pattern: "calico", accessory: "scarf", tail: "long", ears: "normal", fur: "#f2ede2", eye: "#7fb7d6" },
      { pattern: "solid", accessory: "scarf", tail: "long", ears: "normal", fur: "#b8b3a8", eye: "#d9a53a" }
    ] as const;
    for (const variant of variants) {
      const model = new CatModel({ ...DEFAULT_APPEARANCE, ...variant, size: 1 });
      const meshes = countMeshes(model.group);
      const box = bounds(model.group);
      expect(meshes, `${variant.pattern} mesh count`).toBeGreaterThanOrEqual(80);
      expect(box.min.y).toBeGreaterThan(-0.2);
      expect(box.max.y).toBeGreaterThan(0.8);
      expect(box.max.y).toBeLessThan(2.2);
      model.update(0.016);
    }
  });

  it("柯基模型也有眼白 / 高光 / 眉毛 / 白袜 / 脚趾 / 铃铛等细节", () => {
    const dog = new DogModel();
    expect(countMeshes(dog.group)).toBeGreaterThanOrEqual(28);
    const box = bounds(dog.group);
    expect(box.min.y).toBeGreaterThan(-0.08);
    expect(box.min.y).toBeLessThan(0.08);
    expect(box.max.y).toBeGreaterThan(0.6);
    expect(box.max.y).toBeLessThan(1.0);
    dog.update(0.016);
    dog.setPose("walk");
    dog.update(0.016);
    dog.setPose("bark");
    dog.update(0.016);
  });
});
