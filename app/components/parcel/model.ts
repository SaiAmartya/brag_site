import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { arrows, fabric, kraft, planeSticker, shippingLabel } from "./textures";

type Point = [number, number, number];
const panels = 12;
const boxY = -1.64;

// A meridian is a seam under tension. Between meridians, air pressure
// rounds the fabric outwards and pulls the hem into a scalloped profile.
function surface(panel: number, u: number, v: number) {
  const angle = (panel + u + .5) * 2 * Math.PI / panels;
  const arc = .04 + v * 1.54;
  const puff = Math.pow(Math.sin(u * Math.PI), .82);
  const radius = Math.sin(arc) * (1.84 + .168 * puff);
  const height = .49 + 1.83 * Math.cos(arc) + puff * (.064 * Math.sin(arc) + .115 * v ** 8);
  return new T.Vector3(radius * Math.sin(angle), height, radius * Math.cos(angle));
}

function makeCanopy() {
  const vertices: number[] = [], indices: number[] = [], uv: number[] = [];
  const rows = 23, columns = 12;
  for (let panel = 0; panel < panels; panel++) {
    for (let row = 0; row <= rows; row++) {
      for (let column = 0; column <= columns; column++) {
        const u = column / columns, v = row / rows;
        const a = vertices.length / 3, b = a + columns + 1;
        vertices.push(...surface(panel, u, v).toArray());
        uv.push((1 - panel % 2 + u) / 2, 1 - v);
        if (column < columns && row < rows) indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function createParcel() {
  const root = new T.Group(), canopy = new T.Group(), box = new T.Group();
  root.add(canopy, box);
  box.position.y = boxY;
  const cardboard = new T.MeshStandardMaterial({ map: kraft(), roughness: .88 });
  const tape = new T.MeshStandardMaterial({ color: 0xc7833a, roughness: .34 });
  const navy = new T.MeshStandardMaterial({ color: 0x103466, roughness: .54 });
  const line = new T.MeshStandardMaterial({ color: 0x313b55, roughness: .62 });
  const eyelet = new T.MeshStandardMaterial({ color: 0xff7222, roughness: .32 });
  const steel = new T.MeshStandardMaterial({ color: 0xc4d1e4, metalness: .65, roughness: .27 });

  function add(parent: T.Group, geometry: T.BufferGeometry, mat: T.Material, pos: Point) {
    const mesh = new T.Mesh(geometry, mat);
    mesh.position.set(...pos);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  // Repeated fittings share a draw call. Cords terminate exactly at the hem
  // and the top of each webbing ring.
  function repeat(parent: T.Group, geometry: T.BufferGeometry, mat: T.Material,
    count: number, pose: (item: T.Object3D, i: number) => void) {
    const mesh = new T.InstancedMesh(geometry, mat, count);
    const item = new T.Object3D();
    for (let i = 0; i < count; i++) {
      pose(item, i);
      item.updateMatrix();
      mesh.setMatrixAt(i, item.matrix);
    }
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
  }

  add(canopy, makeCanopy(), new T.MeshStandardMaterial({
    map: fabric(), roughness: .51, side: T.DoubleSide,
  }), [0, 0, 0]);
  add(canopy, new T.SphereGeometry(1, 20, 8), eyelet, [0, 2.318, 0]).scale.set(.125, .036, .125);

  const points = Array.from({ length: panels }, (_, i) => surface(i, 0, 1));
  const up = new T.Vector3(0, 1, 0);
  const anchor = (x: number, z: number) => new T.Vector3(x * .92, .78, z * .615);
  const fittings = [anchor(1, 1), anchor(-1, 1), anchor(1, -1), anchor(-1, -1)];
  repeat(canopy, new T.SphereGeometry(.037, 10, 6), eyelet, panels, (item, i) => {
    item.position.copy(points[i]);
  });
  repeat(canopy, new T.CylinderGeometry(.013, .014, 1, 7), line, panels, (item, i) => {
    const tip = points[i];
    const end = anchor(Math.sign(tip.x), Math.sign(tip.z));
    end.y += boxY + .048;
    const direction = tip.clone().sub(end);
    item.position.lerpVectors(end, tip, .5);
    item.scale.y = direction.length();
    item.quaternion.setFromUnitVectors(up, direction.normalize());
  });
  repeat(box, new T.TorusGeometry(.06, .022, 6, 18), steel, 4, (item, i) => {
    item.position.copy(fittings[i]);
  });

  // Carton, lid, tape and two continuous webbing loops.
  add(box, new RoundedBoxGeometry(2.21, 1.36, 1.57, 3, .068), cardboard, [0, -.055, 0]);
  add(box, new RoundedBoxGeometry(2.21, .114, 1.57, 2, .038), cardboard, [0, .669, 0]);
  repeat(box, new RoundedBoxGeometry(.105, 1.49, 1.603, 3, .073), navy, 2, (item, i) => {
    item.position.x = i ? .92 : -.92;
  });
  add(box, new RoundedBoxGeometry(.405, .35, 1.583, 2, .023), tape, [0, .56, 0]);
  add(box, new RoundedBoxGeometry(.012, .004, 1.52, 1, .001), new T.MeshStandardMaterial({
    color: 0x965320, roughness: .45,
  }), [0, .736, 0]);

  function decal(texture: T.Texture, size: [number, number], p: Point, turn = 0, tilt = 0) {
    const paper = new T.MeshStandardMaterial({ map: texture, alphaTest: .45, roughness: .57 });
    const mesh = add(box, new T.PlaneGeometry(...size), paper, p);
    mesh.rotation.set(0, turn, tilt);
    mesh.castShadow = false;
  }
  decal(shippingLabel(), [1.15, .79], [-.237, -.102, .791], 0, .046);
  decal(planeSticker(), [.565, .565], [.525, -.07, .799], 0, -.12);
  decal(arrows(), [.675, .675], [1.111, -.052, 0], Math.PI / 2);
  decal(arrows(), [.675, .675], [-1.111, -.052, 0], -Math.PI / 2);
  decal(planeSticker(), [.81, .81], [.34, -.099, -.794], Math.PI);

  function dispose() {
    const materials = new Set<T.MeshStandardMaterial>();
    root.traverse(child => {
      if (child instanceof T.Mesh) {
        child.geometry.dispose();
        materials.add(child.material);
      }
      if (child instanceof T.InstancedMesh) child.dispose();
    });
    for (const material of materials) {
      material.map?.dispose();
      material.dispose();
    }
  }
  return { root, canopy, box, dispose };
}
