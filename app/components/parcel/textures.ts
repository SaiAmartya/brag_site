import * as T from "three";

type Paint = CanvasRenderingContext2D;
const navy = "#093975";

function paint(width: number, height: number, draw: (ctx: Paint) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d")!);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function kraft() {
  return paint(256, 256, ctx => {
    // Seeded pulp flecks and shallow, parallel corrugations.
    const data = ctx.createImageData(256, 256);
    let seed = 741;
    for (let p = 0; p < 65536; p++) {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      const tone = 20 * (seed / 4294967296 - 0.5) + 3 * Math.cos(p * Math.PI / 4);
      data.data[4 * p] = 230 + tone;
      data.data[4 * p + 1] = 167 + tone;
      data.data[4 * p + 2] = 101 + tone;
      data.data[4 * p + 3] = 255;
    }
    ctx.putImageData(data, 0, 0);
  });
}

export function fabric() {
  return paint(512, 512, ctx => {
    // Each half of the atlas wraps one inflated panel, from vent to hem.
    for (let i = 0; i < 2; i++) {
      const x = 256 * i;
      const gradient = ctx.createLinearGradient(x, 0, x + 256, 0);
      gradient.addColorStop(0, i ? "#ad3210" : "#bea991");
      gradient.addColorStop(.055, i ? "#f94d0b" : "#f1e7dc");
      gradient.addColorStop(.5, i ? "#ff7426" : "#fffbf0");
      gradient.addColorStop(.945, i ? "#ff5014" : "#f7e8d8");
      gradient.addColorStop(1, i ? "#ae3611" : "#c6af9b");
      ctx.fillStyle = gradient;
      ctx.fillRect(x, 0, 256, 512);
      ctx.fillStyle = "#fff9df65";
      ctx.fillRect(x + 2, 0, 3, 512);
      ctx.fillStyle = "#67250a38";
      ctx.fillRect(x, 494, 256, 18);
      ctx.fillStyle = "#fff8d8a5";
      ctx.fillRect(x, 496, 256, 3);
      ctx.fillStyle = "#49160058";
      for (let j = 0; j < 256; j += 12) ctx.fillRect(x + j, 503, 7, 2);
    }
  });
}

export function shippingLabel() {
  return paint(512, 352, ctx => {
    ctx.beginPath();
    ctx.roundRect(2, 2, 508, 348, 20);
    ctx.fillStyle = "#fffdf6";
    ctx.fill();
    ctx.clip();
    for (let i = -1; i < 10; i++) {
      ctx.fillStyle = i % 2 ? "#f7561f" : navy;
      const x = i * 62;
      ctx.beginPath();
      ctx.moveTo(x, 352);
      ctx.lineTo(x + 16, 330);
      ctx.lineTo(x + 53, 330);
      ctx.lineTo(x + 37, 352);
      ctx.fill();
    }
    ctx.fillStyle = navy;
    ctx.fillRect(0, 0, 512, 110);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 76px Arial, sans-serif";
    ctx.fillText("AIR MAIL", 27, 83);
    ctx.fillRect(396, 32, 88, 9);
    ctx.fillRect(396, 55, 88, 9);
    ctx.fillRect(396, 78, 88, 9);
    ctx.fillStyle = "#142238";
    for (let x = 30, i = 0; x < 478; i++) {
      const width = [6, 13, 4, 7, 9, 4, 12, 5, 4, 14, 8][i % 11];
      ctx.fillRect(x, 143, width, i % 7 ? 91 : 101);
      x += width + (i % 3 ? 5 : 10);
    }
    ctx.font = "bold 43px monospace";
    ctx.fillText("KITCHENER, ON", 28, 298);
    ctx.fillStyle = "#ff5719";
    ctx.fillRect(410, 264, 71, 36);
  });
}

export function planeSticker() {
  return paint(256, 256, ctx => {
    ctx.fillStyle = "#fffef7";
    ctx.beginPath();
    ctx.arc(128, 128, 126, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = "#1559bb";
    ctx.beginPath();
    ctx.arc(128, 128, 109, 0, 2 * Math.PI);
    ctx.fill();
    for (const [fill, d] of [
      ["#fff9ec", "M35 115 212 60 138 209 101 159 81 177 81 133Z"],
      ["#ff9c44", "M48 116 204 68 87 132Z"],
      ["#ba360a", "M87 132 204 68 87 165Z"],
      ["#ff6521", "M96 143 204 68 136 197Z"],
    ]) {
      ctx.fillStyle = fill;
      ctx.fill(new Path2D(d));
    }
  });
}

export function arrows() {
  return paint(256, 256, ctx => {
    ctx.fillStyle = ctx.strokeStyle = "#442918";
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.roundRect(8, 8, 240, 240, 17);
    ctx.stroke();
    for (const x of [80, 176]) {
      ctx.fillRect(x - 13, 85, 26, 97);
      ctx.beginPath();
      ctx.moveTo(x, 36);
      ctx.lineTo(x - 42, 103);
      ctx.lineTo(x + 42, 103);
      ctx.fill();
    }
    ctx.fillRect(41, 195, 174, 16);
  });
}
