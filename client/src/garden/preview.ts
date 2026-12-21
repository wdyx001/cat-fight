import * as THREE from "three";
import type { Appearance } from "./content";
import { CatModel } from "./models";

/**
 * 开始 / 捏脸界面的独立 3D 预览。透明背景叠在 CSS 天空与草地上。
 * 它和主游戏使用同一个 CatModel，所以“预览长什么样，进场就长什么样”。
 */
export class CatPreview {
  private readonly canvas: HTMLCanvasElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
  private model: CatModel | null = null;
  private time = 0;
  private readonly blob: THREE.Mesh;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setSize(canvas.clientWidth || 360, canvas.clientHeight || 198, false);

    this.camera.position.set(1.72, 1.12, 2.42);
    this.camera.lookAt(0, 0.7, 0);

    this.scene.add(new THREE.HemisphereLight("#edf8ff", "#6e8358", 1.25));
    const sun = new THREE.DirectionalLight("#fff0cb", 2.5);
    sun.position.set(4, 8, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(512, 512);
    sun.shadow.camera.left = -3;
    sun.shadow.camera.right = 3;
    sun.shadow.camera.top = 3;
    sun.shadow.camera.bottom = -3;
    sun.shadow.camera.near = 0.1;
    sun.shadow.camera.far = 20;
    sun.shadow.bias = -0.0005;
    this.scene.add(sun, sun.target);

    // 没有地面几何体，只有一块柔和的贴地阴影，透明背景下也能站得住。
    this.blob = new THREE.Mesh(
      new THREE.CircleGeometry(0.9, 24),
      new THREE.MeshBasicMaterial({ color: "#315c30", transparent: true, opacity: 0.28, depthWrite: false })
    );
    this.blob.rotation.x = -Math.PI / 2;
    this.blob.position.set(0, 0.006, 0.05);
    this.blob.scale.set(1, 0.55, 1);
    this.scene.add(this.blob);
  }

  setAppearance(appearance: Appearance): void {
    if (this.model) {
      this.scene.remove(this.model.group);
      this.model.dispose();
    }
    this.model = new CatModel(appearance);
    this.model.group.position.set(0, 0, 0);
    this.scene.add(this.model.group);
    this.resize();
  }

  resize(): void {
    const width = this.canvas.clientWidth || 360;
    const height = this.canvas.clientHeight || 198;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / Math.max(1, height);
    this.camera.fov = width < 360 ? 40 : 34;
    this.camera.updateProjectionMatrix();
  }

  render(dt: number): void {
    this.time += dt;
    if (this.model) {
      this.model.group.rotation.y = this.time * 0.36 + 0.25;
      this.model.setPose("idle");
      this.model.update(dt);
    }
    (this.blob.material as THREE.MeshBasicMaterial).opacity = 0.27 + Math.sin(this.time * 2) * 0.015;
    this.renderer.render(this.scene, this.camera);
  }

  setVisible(visible: boolean): void {
    this.canvas.style.visibility = visible ? "visible" : "hidden";
  }

  get isDisposed(): boolean {
    return this.disposed;
  }

  private disposed = false;

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.model?.dispose();
    this.renderer.dispose();
  }
}
