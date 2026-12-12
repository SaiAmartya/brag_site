import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export function createStudio(canvas: HTMLCanvasElement, distance: number) {
  const renderer = new T.WebGLRenderer({
    canvas, alpha: true, antialias: true, powerPreference: "low-power",
  });
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(27, 1, 0.1, 35);
  camera.position.set(0, 0, distance);

  const environment = new RoomEnvironment();
  const generator = new T.PMREMGenerator(renderer);
  const lightMap = generator.fromScene(environment, 0.04, 0.1, 100, { size: 128 });
  environment.dispose();
  generator.dispose();
  scene.environment = lightMap.texture;
  scene.environmentIntensity = 0.39;
  const ambient = new T.HemisphereLight(0xe8f5ff, 0x72a3ff, 0.67);
  scene.add(ambient);
  const key = new T.DirectionalLight(0xfff1db, 1.83);
  key.position.set(-4, 6, 3);
  key.castShadow = true;
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.1, far: 14 });
  key.shadow.mapSize.setScalar(512);
  key.shadow.normalBias = 0.013;
  key.shadow.radius = 4;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const rim = new T.DirectionalLight(0xa2caff, 2.67);
  rim.position.set(4, 2, -3);
  scene.add(key, rim);

  function dispose() {
    lightMap.dispose();
    key.shadow.dispose();
    renderer.dispose();
  }
  return { scene, camera, renderer, dispose };
}
