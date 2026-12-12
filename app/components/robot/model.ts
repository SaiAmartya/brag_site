import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

type Point = [number, number, number];
const halfPi = Math.PI / 2;

// A superellipsoid gives the shell and the glass a continuously curved surface.
// Map the screen in local x/y coordinates so the LEDs follow that curvature.
function shell(exponent: number, depth: number) {
  const geometry = new T.SphereGeometry(1, 92, 56);
  const { position, normal, uv } = geometry.attributes;
  const pow = (n: number, p: number) => Math.sign(n) * Math.pow(Math.abs(n), p);
  const n = new T.Vector3();
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
    const r = Math.hypot(x, y) || 1;
    const component = (v: number) => pow(v / r, exponent) * pow(r, depth);
    const surfaceNormal = (v: number) => pow(v / r, 2 - exponent) * pow(r, 2 - depth);
    const sx = component(x), sy = component(y);
    position.setXYZ(i, sx, sy, pow(z, depth));
    n.set(surfaceNormal(x), surfaceNormal(y), pow(z, 2 - depth)).normalize();
    normal.setXYZ(i, n.x, n.y, n.z);
    uv.setXY(i, sx * 0.5 + 0.5, sy * 0.5 + 0.5);
  }
  return geometry;
}

function faceDisplay() {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  let previous = -1;

  function draw(open: number) {
    const frame = Math.round(open * 10);
    if (frame === previous) return;
    previous = frame;
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#00030a";
    ctx.fillRect(0, 0, 768, 512);
    ctx.lineCap = "round";
    ctx.shadowColor = "#08c5ff";
    ctx.shadowBlur = 23;
    ctx.strokeStyle = "#96faff";
    for (const x of [232, 536]) {
      ctx.lineWidth = 50;
      ctx.beginPath();
      ctx.moveTo(x, 227 - frame * 4.8);
      ctx.lineTo(x, 227 + frame * 4.8);
      ctx.stroke();
    }
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.arc(384, 284, 63, 0.19 * Math.PI, 0.81 * Math.PI);
    ctx.stroke();
    ctx.shadowColor = "#ff6944";
    ctx.shadowBlur = 16;
    ctx.strokeStyle = "#ff9b70";
    ctx.lineWidth = 15;
    for (const x of [157, 611]) {
      ctx.beginPath();
      ctx.moveTo(x - 15, 319);
      ctx.lineTo(x + 15, 319);
      ctx.stroke();
    }
    map.needsUpdate = true;
  }
  draw(1);
  return { map, draw };
}

export function createRobot() {
  const face = faceDisplay();
  const enamel = (color: number, roughness = 0.31, metalness = 0.09) =>
    new T.MeshStandardMaterial({ color, roughness, metalness });
  const white = enamel(0xf2f5ff);
  const blue = enamel(0x1351dc, 0.26, 0.25);
  const navy = enamel(0x142341, 0.35, 0.3);
  const rubber = enamel(0x222b3a, 0.63);
  const trim = enamel(0xb9c9dd, 0.31, 0.55);
  const metal = enamel(0xb5c4da, 0.22, 0.92);
  const orange = enamel(0xff6416, 0.27, 0.15);
  const visor = new T.MeshStandardMaterial({
    color: 0x040919, roughness: 0.19, metalness: 0.48, envMapIntensity: 0.32,
    emissive: 0xffffff, emissiveMap: face.map, emissiveIntensity: 1.45,
  });

  const root = new T.Group();
  function group(parent: T.Group, p: Point) {
    const g = new T.Group();
    g.position.set(...p);
    parent.add(g);
    return g;
  }
  function add(parent: T.Group, mat: T.Material, p: Point, geometry: T.BufferGeometry) {
    const mesh = new T.Mesh(geometry, mat);
    mesh.position.set(...p);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  const sphere = new T.SphereGeometry(1, 32, 20);
  const oval = (g: T.Group, m: T.Material, p: Point, radii: Point, shape = sphere) => {
    const mesh = add(g, m, p, shape);
    mesh.scale.set(...radii);
    return mesh;
  };
  const box = (g: T.Group, m: T.Material, p: Point, size: Point, radius: number) =>
    add(g, m, p, new RoundedBoxGeometry(...size, radius > 0.1 ? 5 : 2, radius));
  const ring = (g: T.Group, m: T.Material, p: Point, radius: number, tube: number) =>
    add(g, m, p, new T.TorusGeometry(radius, tube, 12, 48));
  function capsule(g: T.Group, m: T.Material, a: Point, b: Point, radius: number) {
    const dir = new T.Vector3(...b).sub(new T.Vector3(...a));
    const mid = dir.clone().multiplyScalar(0.5).add(new T.Vector3(...a));
    const mesh = add(g, m, mid.toArray(), new T.CapsuleGeometry(radius, dir.length(), 6, 20));
    mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir.normalize());
    return mesh;
  }
  function disc(g: T.Group, m: T.Material, p: Point, radius: number, depth: number) {
    const mesh = add(g, m, p, new T.CylinderGeometry(radius, radius, depth, 48));
    mesh.rotation.x = halfPi;
    return mesh;
  }

  // Helmet, face gasket and antenna.
  const head = group(root, [0, 0.66, 0]);
  const helmet = shell(0.70, 0.78);
  oval(head, white, [0, 0, 0], [1.26, 1.015, 0.97], helmet);
  oval(head, trim, [0, -0.025, 0.29], [1.131, 0.86, 0.743], helmet);
  oval(head, navy, [0, -0.025, 0.32], [1.111, 0.835, 0.738], helmet);
  oval(head, visor, [0, -0.025, 0.42], [1.081, 0.793, 0.731], helmet);
  const aerial = group(head, [0.38, 0.942, -0.11]);
  aerial.rotation.z = -0.23;
  oval(aerial, navy, [0, 0, 0], [0.14, 0.114, 0.14]);
  capsule(aerial, metal, [0, 0, 0], [0, 0.476, 0], 0.039);
  oval(aerial, orange, [0, 0.494, 0], [0.159, 0.159, 0.159]);

  for (const side of [-1, 1]) {
    const ear = group(head, [side * 1.161, -0.055, -0.04]);
    ear.rotation.y = side * halfPi;
    disc(ear, rubber, [0, 0, 0.02], 0.487, 0.142);
    ring(ear, navy, [0, 0, 0.074], 0.425, 0.077);
    disc(ear, metal, [0, 0, 0.125], 0.447, 0.1);
    oval(ear, blue, [0, 0, 0.228], [0.469, 0.469, 0.198], shell(1, 0.59));
    ring(ear, navy, [0, 0, 0.411], 0.299, 0.012);
    disc(ear, blue, [0, 0, 0.414], 0.288, 0.049);
    for (let i = -1; i <= 1; i++) {
      const h = i === 0 ? 0.114 : 0.056;
      capsule(ear, white, [i * 0.096, h, 0.443], [i * 0.096, -h, 0.443], 0.024);
    }
  }

  // Pressure suit, oxygen pack, collar and chest insignia.
  const body = group(root, [0, -0.855, 0]);
  box(body, navy, [0, 0.05, -0.583], [1.41, 1.15, 0.55], 0.24);
  box(body, blue, [0, 0.065, -0.765], [1.304, 1.03, 0.41], 0.2);
  for (let i = -1; i < 2; i++) box(body, navy, [0, i * 0.133, -0.97], [0.71, 0.065, 0.03], 0.015);
  oval(body, rubber, [0, -0.404, 0], [0.63, 0.316, 0.476]);
  oval(body, white, [0, 0.012, 0], [0.692, 0.652, 0.54], shell(0.86, 0.86));
  ring(body, navy, [0, 0.52, 0], 0.462, 0.115).rotation.x = halfPi;
  ring(body, orange, [0, 0.44, 0], 0.51, 0.102).rotation.x = halfPi;
  box(body, trim, [0, -0.015, 0.505], [0.752, 0.418, 0.14], 0.069);
  box(body, blue, [0, -0.012, 0.54], [0.71, 0.381, 0.126], 0.062);
  for (const side of [-1, 1]) {
    for (const dy of [-1, 1]) {
      capsule(body, white, [side * 0.212, -0.012, 0.609], [side * 0.127, dy * 0.068 - 0.012, 0.609], 0.022);
    }
  }
  capsule(body, white, [-0.034, -0.114, 0.609], [0.035, 0.097, 0.609], 0.022);

  // Separate wrist pivot lets the hand wave without rotating the whole suit.
  function glove(p: Point, turned: boolean) {
    const hand = group(body, p);
    ring(hand, navy, [0, -0.065, 0], 0.186, 0.065).rotation.x = halfPi;
    ring(hand, orange, [0, 0.015, 0], 0.202, 0.066).rotation.x = halfPi;
    oval(hand, white, [0, 0.222, 0], [0.274, 0.273, 0.204]);
    for (let i = -1; i <= 1; i++) {
      const extent = turned ? 0.46 : 0.7 - Math.abs(i) * 0.091;
      capsule(hand, white, [i * 0.14, 0.311, 0], [i * (turned ? 0.16 : 0.222), extent, turned ? 0.096 : 0], 0.105);
    }
    capsule(hand, white, [-0.132, 0.152, 0.056], [-0.336, 0.353, 0.139], 0.117);
    return hand;
  }
  for (const side of [-1, 1]) {
    oval(body, rubber, [side * 0.634, 0.129, 0], [0.277, 0.282, 0.276]);
  }
  capsule(body, white, [0.79, 0.09, 0.01], [1.19, -0.138, 0.171], 0.247);
  oval(body, navy, [1.196, -0.138, 0.182], [0.232, 0.232, 0.232]);
  capsule(body, white, [1.29, -0.071, 0.229], [1.658, 0.216, 0.359], 0.236);
  const wave = glove([1.767, 0.344, 0.403], false);
  wave.rotation.y = 0.33;
  capsule(body, white, [-0.771, 0.089, 0], [-1.328, -0.131, 0.225], 0.241);
  const left = glove([-1.471, -0.195, 0.294], true);
  left.rotation.set(-0.27, 0.57, 2.02);

  function boot(side: number) {
    const leg = group(body, [0.347 * side, -0.477, 0.005]);
    leg.rotation.set(side < 0 ? -0.91 : -0.239, side * 0.21, side * 0.421);
    capsule(leg, white, [0, -0.14, 0], [0, -0.474, 0], 0.28);
    ring(leg, navy, [0, -0.475, 0], 0.229, 0.075).rotation.x = halfPi;
    ring(leg, blue, [0, -0.564, 0], 0.247, 0.071).rotation.x = halfPi;
    box(leg, white, [0, -0.761, 0.109], [0.671, 0.513, 0.891], 0.243);
    box(leg, navy, [0, -0.891, 0.119], [0.668, 0.209, 0.898], 0.101);
    box(leg, orange, [0, -0.944, 0.119], [0.664, 0.188, 0.884], 0.09);
    for (let i = -2; i <= 2; i++) box(leg, orange, [0, -1.021, 0.115 + i * 0.14], [0.466, 0.068, 0.066], 0.03);
    return leg;
  }
  const kick = boot(-1);
  boot(1);
  return { root, head, wave, kick, face };
}
