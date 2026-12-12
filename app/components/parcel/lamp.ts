import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

type Point = [number, number, number];
const height = 1.67, width = 1.68, depth = 1.4, middle = -.065;
const power = (x: number, p: number) => Math.sign(x) * Math.pow(Math.abs(x), p);

// The upper dome rounds over like a sphere. The lower half spreads into
// a gently flattened base. Markings and the smile follow this same surface.
function front(x: number, y: number) {
  const t = (y - middle) / height;
  const n = t < 0 ? 3.3 : 2.14;
  const radius = (1 - Math.abs(t) ** n) ** (1 / n);
  return depth * Math.sqrt(Math.max(0, radius * radius - (x / width) ** 2));
}

function silicone() {
  const geometry = new T.SphereGeometry(1, 72, 52);
  const { position, normal } = geometry.attributes;
  const colors: number[] = [];
  const cream = new T.Color(0xffecdc);
  const peach = new T.Color(0xffac68);
  const p = new T.Vector3(), tint = new T.Color();
  for (let i = 0; i < position.count; i++) {
    p.fromBufferAttribute(position, i);
    const n = p.y < 0 ? 3.3 : 2.14;
    const t = power(p.y, 2 / n);
    const radial = (1 - Math.abs(t) ** n) ** (1 / n);
    const angle = Math.atan2(p.z, p.x);
    const x = Math.cos(angle) * radial * width;
    const z = Math.sin(angle) * radial * depth;
    const y = t * height + middle;
    position.setXYZ(i, x, y, z);
    const r = radial ** (n - 2);
    p.set(x * r / width ** 2, power(t, n - 1) / height, z * r / depth ** 2).normalize();
    normal.setXYZ(i, p.x, p.y, p.z);
    // Warm light from below, with soft occlusion where paws touch the shell.
    const shade = (a: number, b: number, c: number) =>
      Math.exp(-8 * ((Math.abs(x) - a) ** 2 + (y - b) ** 2 + (z - c) ** 2));
    const occlusion = .45 * shade(.75, -1.3, 1.07) + .42 * shade(1.28, -.63, .9);
    tint.lerpColors(cream, peach, T.MathUtils.smoothstep(-t, -.22, .98));
    tint.multiplyScalar(.86 - occlusion);
    colors.push(...tint.toArray());
  }
  geometry.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  return geometry;
}

// Project a disk onto the face, slightly domed at the middle so light
// traces the edge of each molded patch.
function marking(x: number, y: number, w: number, h: number, angle: number, lift: number) {
  const g = new T.RingGeometry(0, 1, 40, 8);
  const positions = g.attributes.position;
  for (let i = 0; i < positions.count; i++) {
    const u = positions.getX(i), v = positions.getY(i);
    const px = x + w * u * Math.cos(angle) - h * v * Math.sin(angle);
    const py = y + w * u * Math.sin(angle) + h * v * Math.cos(angle);
    positions.setXYZ(i, px, py, front(px, py) + .008 + lift * Math.sqrt(Math.max(0, 1-u*u-v*v)));
  }
  g.computeVertexNormals();
  return g;
}

export function createLamp() {
  const root = new T.Group();
  const batches = new Map<T.MeshStandardMaterial, T.BufferGeometry[]>();
  const material = (color: number, roughness = .52) =>
    new T.MeshStandardMaterial({ color, roughness });
  const charcoal = material(0x282537);
  const graphite = material(0x3a3544);
  const candy = material(0xff8b78, .6);
  candy.emissive.setHex(0x5b1b12);
  const dark = material(0x100c17, .35);
  const glass = material(0x060510, .18);
  glass.envMapIntensity = .32;
  const glint = material(0xfff9eb);
  glint.emissive.setHex(0xfff7dc);
  const shell = new T.MeshStandardMaterial({
    vertexColors: true, roughness: .54, emissive: 0xff9f47, emissiveIntensity: .36,
  });
  const parts = new T.Group();
  function place(mat: T.MeshStandardMaterial, shape: T.BufferGeometry,
    position: Point = [0, 0, 0], parent: T.Object3D = parts) {
    const mesh = new T.Mesh(shape, mat);
    mesh.position.set(...position);
    parent.add(mesh);
    return mesh;
  }
  function oval(mat: T.MeshStandardMaterial, pos: Point, size: Point, parent: T.Object3D = parts, segments = 24) {
    const mesh = place(mat, new T.SphereGeometry(1, segments, Math.ceil(segments * .66)), pos, parent);
    mesh.scale.set(...size);
    return mesh;
  }
  place(shell, silicone());

  for (const sign of [-1, 1]) {
    const ear = oval(charcoal, [sign * 1.13, 1.29, -.08], [.53, .58, .38], parts, 36);
    ear.rotation.set(-.13, .32 * sign, -.38 * sign);
    oval(graphite, [0, 0, .61], [.66, .68, .45], ear);

    place(graphite, marking(.715 * sign, .43, .399, .485, .53 * sign, .051));
    const eyeX = sign * .626;
    const eye = oval(glass, [eyeX, .4, front(eyeX, .4) + .054], [.157, .188, .087]);
    eye.rotation.set(-.22, sign * .32, 0);
    oval(glint, [-.25, .31, .88], [.278, .232, .19], eye, 14);
    oval(glint, [.26, -.23, .93], [.115, .1, .114], eye, 10);
    place(candy, marking(1.01 * sign, -.118, .211, .11, .08 * sign, .02));

    // The sleeves run diagonally from the shoulders to the belly.
    const arm = oval(charcoal, [1.33 * sign, -.602, .706], [.345, .318, .79], parts, 32);
    arm.rotation.set(.37, -.64 * sign, 0, "YXZ");

    // Rotate each paw towards the viewer. The pads use the paw's local
    // coordinate system so the little toes stay attached to its curvature.
    const paw = oval(charcoal, [.748 * sign, -1.29, 1.142], [.421, .465, .4], parts, 34);
    paw.rotation.set(-.24, sign * .19, sign * .17);
    const pad = oval(candy, [0, -.19, .932], [.415, .274, .115], paw);
    for (const side of [-1, 1]) {
      oval(candy, [.196 * side, .13, .98], [.56, .84, .63], pad, 14);
    }
    for (const toe of [-1, 0, 1]) {
      const y = toe ? .256 : .392;
      const z = toe ? .825 : .91;
      const bean = oval(candy, [toe * .388, y, z], [.136, .16, .095], paw, 16);
      bean.rotation.set(-.31, toe * .4, -toe * .3);
    }
  }

  const nose = new T.SphereGeometry(1, 28, 18);
  const positions = nose.attributes.position;
  for (let i = 0; i < positions.count; i++) {
    positions.setX(i, positions.getX(i) * (1 + .38 * positions.getY(i)));
  }
  nose.computeVertexNormals();
  place(dark, nose, [0, .313, front(0, .313) + .035]).scale.set(.146, .097, .068);
  const smile = [[-.268,.178],[-.206,.109],[-.124,.097],[0,.194],[.124,.097],[.206,.109],[.268,.178]];
  const points = smile.map(([x, y]) => new T.Vector3(x, y, front(x, y) + .016));
  place(dark, new T.TubeGeometry(new T.CatmullRomCurve3(points), 32, .023, 8));
  for (const tip of [points[0], points[points.length - 1]]) {
    oval(dark, tip.toArray(), [.023, .023, .023], parts, 10);
  }
  oval(dark, [0, .206, front(0, .206) + .017], [.02, .062, .021]);

  // All details are fixed to the lamp. Draw the entire character in one
  // call per finish, even when seen close up on a high-density phone.
  parts.updateMatrixWorld();
  parts.traverse(part => {
    if (!(part instanceof T.Mesh)) return;
    const geometry = part.geometry.applyMatrix4(part.matrixWorld);
    const batch = batches.get(part.material) ?? [];
    batch.push(geometry);
    batches.set(part.material, batch);
  });
  for (const [finish, shapes] of batches) {
    const geometry = shapes.length === 1 ? shapes[0] : mergeGeometries(shapes);
    const mesh = new T.Mesh(geometry, finish);
    mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
  }

  function dispose() {
    for (const mesh of root.children) {
      if (mesh instanceof T.Mesh) {
        mesh.geometry.dispose();
        mesh.material.dispose();
      }
    }
  }
  return { root, dispose };
}
