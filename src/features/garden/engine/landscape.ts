import { house } from "../sanctuary";
import { CanvasTexture, NearestFilter, SRGBColorSpace } from "three";
import { beds } from "../model";
import { blocks } from "./botany";

function randomStream(seed = 127) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
const path = (x: number, z: number) =>
  Math.abs(z + 5.84 + 0.25 * Math.sin(x * 0.8)) < 0.73 ||
  Math.abs(x - 6.15 + 0.45 * Math.cos(z)) < 0.72 ||
  (z > 4.95 && Math.abs(x - 0.8 - Math.sin(z)) < 0.9);
// Paint a local texel grid only once. The continuous surface ends at the riverbank.
export function turf() {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 480;
  const ctx = canvas.getContext("2d")!,
    rand = randomStream();
  for (let v = 0; v < 480; v++)
    for (let u = 0; u < 768; u++) {
      const x = u / 16 - 24,
        z = v / 16 - 24;
      const noise =
        rand() +
        0.37 * Math.sin(x * 3 + Math.sin(z * 4)) +
        0.26 * Math.sin(z * 5 + x) +
        0.3 * Math.cos(z * 1.7 - x * 2);
      const shade = Math.hypot(x * 0.78, z * 0.64);
      const palette = path(x + rand() * 0.17, z + rand() * 0.16)
        ? ["#ca8855", "#e3a762", "#f3bd77", "#ffd891"]
        : shade < 4.1 + noise * 0.62
          ? ["#7dba46", "#97c84c", "#abcf50", "#c5de5b"]
          : ["#388550", "#47964c", "#5ead49", "#81bc43"];
      ctx.fillStyle =
        palette[Math.max(0, Math.min(3, Math.floor(noise * 1.7 + 1)))];
      ctx.fillRect(u, v, 1, 1);
    }
  for (let i = 0; i < 2600; i++) {
    const x = rand() * 768,
      y = rand() * 480;
    ctx.fillStyle = i % 2 ? "#f8ffac66" : "#31482d20";
    ctx.fillRect(x | 0, y | 0, 2 + ((rand() * 4) | 0), 1);
  }
  // Cool pockets of shade between warm shafts of light.
  for (let i = 0; i < 2500; i++) {
    const x = rand() * 22 - 11,
      z = rand() * 17 - 11;
    const edge = Math.min(1, Math.max(0, (Math.hypot(x, z) - 3) / 4));
    if (rand() > edge) continue;
    ctx.fillStyle = "rgba(7,58,50,.14)";
    ctx.fillRect(
      Math.round((x + 24) * 16),
      Math.round((z + 24) * 16),
      Math.floor(rand() * 15 + 6),
      Math.floor(rand() * 9 + 4),
    );
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.magFilter = texture.minFilter = NearestFilter;
  texture.generateMipmaps = false;
  return texture;
}

export function landscape(area: number) {
  const { box, parts } = blocks(),
    rand = randomStream(127 + area * 731);
  const pick = (a: string[]) => a[Math.floor(rand() * a.length)];
  const wood = "#814530",
    bamboo = "#d68c47";
  // Terraced shore, turquoise stream and hand-laid footbridge
  box("#98593b", 0, -0.7, -9, 48, 1.39, 30);
  box("#369c9b", 0, -0.51, 8, 48, 0.25, 4.4);
  box("#498947", 0, -0.61, 18, 48, 1.2, 16);
  for (let i = 0; i < 320; i++) {
    const x = rand() * 34 - 17;
    box(
      pick(["#59cbc1", "#94e5d5", "#38b3ad", "#e7ffdc"]),
      x,
      -0.38 + rand() * 0.01,
      6.12 + rand() * 3.78,
      0.13 + rand() * 0.72,
      0.009,
      0.05 + rand() * 0.07,
    );
  }
  for (let i = 0; i < 170; i++) {
    const x = rand() * 26 - 13;
    box(
      pick(["#3f903d", "#659f3e", "#93c849"]),
      x,
      -0.09,
      5.96,
      0.36,
      0.21,
      0.19 + rand() * 0.41,
    );
    box(
      pick(["#a05d4b", "#753e37", "#db9757"]),
      x,
      -0.31,
      6,
      0.37,
      0.22,
      0.22 + rand() * 0.16,
    );
  }
  for (let i = 0; i < 16; i++)
    box(
      i % 3 ? bamboo : "#e6a758",
      0.55,
      0.08 + Math.sin(i * 0.21) * 0.19,
      5.8 + i * 0.3,
      2,
      0.14,
      0.28,
    );
  for (const x of [-0.38, 1.48]) {
    for (const z of [6, 7.9, 9.9]) box(wood, x, 0.39, z, 0.15, 1.36, 0.16);
    box(bamboo, x, 0.89, 7.96, 0.14, 0.14, 4.38);
  }
  function shadow(x: number, z: number, r: number) {
    for (let i = 0; i < 3; i++)
      box(
        ["#609440", "#527e3a", "#40683d"][i],
        x + 0.25,
        0.008 + i * 0.004,
        z + 0.15,
        r * (2 - 0.27 * i),
        0.01,
        r * (1.26 - 0.16 * i),
        0,
        0.23,
      );
  }
  // Branches with layers of shaded leaves, clusters of blossoms and trailing vines.
  function crown(
    x: number,
    y: number,
    z: number,
    r: number,
    pink: boolean,
    small = false,
  ) {
    const colors = pink
      ? ["#983354", "#db4771", "#fa7890", "#ffb3a6", "#ffdeae"]
      : ["#175540", "#24704b", "#3f994e", "#83b941", "#c4d94c"];
    const n = small ? 9 : 48;
    for (let i = 0; i < n; i++) {
      const angle = i * 2.4,
        dist = Math.sqrt(i / n),
        dx = dist * Math.cos(angle),
        dz = dist * Math.sin(angle);
      const w = r * (0.44 + rand() * 0.43);
      const top = y + r * (0.54 - 0.51 * dist + rand() * 0.21);
      const tone = Math.max(1, Math.min(3, Math.round(2.9 - dx - dist)));
      box(
        colors[tone - 1],
        x + dx * r,
        top - r * 0.34,
        z + dz * r,
        w,
        r * 0.58,
        w * 0.85,
      );
      box(
        colors[tone],
        x + dx * r,
        top,
        z + dz * r,
        w * 0.96,
        r * 0.21,
        w * 0.87,
      );
      for (let j = 0; j < (small ? 1 : 4); j++) {
        box(
          colors[tone + 1],
          x + dx * r + (rand() - 0.5) * w,
          top + r * 0.12,
          z + dz * r + (rand() - 0.5) * w,
          r * 0.16,
          r * 0.09,
          r * 0.19,
        );
      }
      if (!small || r < 1)
        for (let j = 0; j < 3; j++) {
          const leafX = x + dx * r + (j - 1) * w * 0.31;
          box(
            colors[tone + (j === 1 ? 1 : 0)],
            leafX,
            top - r * rand() * 0.36,
            z + dz * r + w * 0.46,
            w * 0.32,
            r * (0.12 + rand() * 0.19),
            0.12,
          );
        }
      if (!small && i % 6 === 1) {
        for (let j = 0; j < 6 + rand() * 6; j++)
          box(
            j % 2 ? "#378141" : "#68a23f",
            x + dx * r + 0.06 * (j % 2),
            top - j * 0.15,
            z + dz * r + w * 0.44,
            0.12,
            0.2,
            0.1,
          );
      }
    }
  }
  function tree(x: number, z: number, h: number, pink = false) {
    shadow(x, z, 1.9);
    box("#55362a", x, h / 2, z, 0.56, h, 0.56);
    for (let i = 0; i < 5; i++) {
      const a = i * 1.29;
      box(
        wood,
        x + 0.31 * Math.sin(a),
        0.29,
        z + 0.31 * Math.cos(a),
        0.24,
        0.75,
        0.28,
        -0.6,
        a,
      );
      box(
        "#925033",
        x + 0.24 * Math.sin(a),
        h * 0.63,
        z + 0.24 * Math.cos(a),
        0.14,
        h * 0.93,
        0.12,
      );
      box(
        wood,
        x + 0.46 * Math.sin(a),
        h * 0.8,
        z + 0.46 * Math.cos(a),
        0.26,
        h * 0.57,
        0.27,
        0.77,
        a,
      );
    }
    crown(x, h, z, 1.64, pink);
    crown(x - 0.58, h + 0.83, z - 0.04, 1.27, pink);
  }
  function palm(x: number, z: number) {
    for (let i = 0; i < 14; i++)
      box(
        i % 2 ? wood : bamboo,
        x + Math.sin(i * 0.14) * 0.6,
        i * 0.31,
        z,
        0.35 - i * 0.009,
        0.33,
        0.35 - i * 0.009,
      );
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4;
      for (let j = 0; j < 9; j++) {
        const d = j * 0.31;
        box(
          ["#286b43", "#539e37", "#9dc943"][i % 3],
          x + 0.55 + Math.sin(a) * d,
          4.2 + d * (1.3 - (i % 3) * 0.29) - 0.49 * d * d,
          z + Math.cos(a) * d,
          0.25 + Math.sin(j * 0.4) * 0.45,
          0.14,
          0.43,
          0,
          a,
        );
      }
    }
  }
  tree(-7, -2, 3.45, true);
  tree(6.8, -5.6, 4.2, true);
  tree(-9, 4, 3.45);
  tree(9, 2, 3.85);
  palm(-6, -8);
  palm(4.4, -6.8);
  if (area === 0) {
    // Nipa house on stilts, slatted walls, capiz panes, roof courses and a shaded porch
    const { x: cx, z: cz } = house;
    shadow(cx, cz, 3);
    for (const x of [-2, 2])
      for (const z of [-1.45, 1.45])
        box(wood, cx + x, 1.7, cz + z, 0.21, 3.4, 0.21);
    box(wood, cx, 0.95, cz, 4.7, 0.24, 3.75);
    box("#b96237", cx, 2.12, cz - 0.18, 4.15, 2.15, 2.65);
    for (let i = -10; i <= 10; i++)
      box(
        i % 3 ? bamboo : "#e69c50",
        cx + i * 0.2,
        2.1,
        cz + 1.17,
        0.183,
        2.12,
        0.1,
      );
    box("#61332b", cx, 2, cz + 1.26, 0.85, 1.93, 0.1);
    for (const side of [-1, 1]) {
      const x = cx + side * 1.24;
      box(wood, x, 2.22, cz + 1.25, 1.14, 1.26, 0.15);
      for (let j = 0; j < 9; j++)
        box(
          j % 2 ? "#fff2a2" : "#ffc448",
          x + ((j % 3) - 1) * 0.34,
          1.88 + Math.floor(j / 3) * 0.34,
          cz + 1.34,
          0.28,
          0.28,
          0.1,
        );
      box(bamboo, x, 1.52, cz + 1.71, 1.67, 0.1, 0.1);
      for (let i = 0; i < 7; i++)
        box(wood, x - 0.7 + i * 0.23, 1.27, cz + 1.71, 0.08, 0.55, 0.08);
    }
    for (let i = 0; i < 5; i++)
      box(
        i % 2 ? bamboo : wood,
        cx,
        0.91 - i * 0.21,
        cz + 1.98 + i * 0.27,
        1.2,
        0.19,
        0.34,
      );
    for (let i = 0; i < 13; i++) {
      const w = 5.3 - i * 0.25,
        d = 4.4 - i * 0.33;
      box(
        ["#8b4431", "#aa5032", "#ce6737"][i % 3],
        cx,
        3 + i * 0.16,
        cz,
        w,
        0.24,
        d,
      );
      for (let j = 0; j < Math.floor(w * 5); j++)
        box(
          pick(["#ffa745", "#e28640", "#bf5d2f"]),
          cx - w / 2 + j * 0.2,
          3.04 + i * 0.16,
          cz + d * 0.5,
          0.18,
          0.21,
          0.21,
        );
    }
  } else {
    // Named landmarks keep the active clearing recognizable from the same camera.
    const backdrop = -8.4;
    if (area === 1) {
      for (const x of [-3.7, -1.7, 1.6]) palm(x, backdrop + Math.sin(x));
    } else if (area === 2) {
      for (const x of [-3.6, 0.4]) {
        tree(x, backdrop, 3.4);
        for (let i = 0; i < 16; i++)
          box(
            "#ffb527",
            x + Math.sin(i * 4) * 1.53,
            2.5 + rand(),
            backdrop + 1.18 + rand() * 0.54,
            0.18,
            0.29,
            0.17,
          );
      }
    } else if (area === 3) {
      box("#368e98", -1, 0.04, backdrop, 7, 0.11, 3.2);
      for (let i = 0; i < 22; i++) {
        const x = rand() * 6 - 4.1,
          z = backdrop + rand() * 2.5 - 1.25;
        box("#78bf47", x, 0.12, z, 0.6, 0.05, 0.5, 0, i);
        if (i % 3 === 0) box("#ffbbd5", x, 0.26, z, 0.3, 0.22, 0.3, 0, i);
      }
    } else if (area === 4) {
      for (let i = 0; i < 32; i++) {
        const x = rand() * 9 - 5,
          z = backdrop + rand() * 2 - 1;
        const h = 2 + rand() * 3;
        box(i % 2 ? "#76a439" : "#396937", x, h / 2, z, 0.15, h, 0.15);
        for (let y = 0.6; y < h; y += 0.8)
          box("#abd155", x, y, z, 0.18, 0.08, 0.18);
        crown(x, h, z, 0.62, false, true);
      }
    } else if (area === 5) {
      for (let i = 0; i < 32; i++) {
        const x = rand() * 9 - 5,
          z = backdrop + rand() * 2 - 1,
          h = 1 + rand();
        box("#447739", x, h / 2, z, 0.09, h, 0.09);
        box("#ffb626", x, h, z, 0.59, 0.58, 0.18, 0.3);
        box("#87431d", x, h, z + 0.11, 0.29, 0.29, 0.1, 0.3);
      }
    } else if (area === 6) {
      for (const x of [-4, 0, 3]) tree(x, backdrop, 3, true);
      for (let i = 0; i < 20; i++)
        crown(rand() * 8 - 5, 1, backdrop + 1, 0.42, true, true);
    } else if (area === 7) {
      for (let i = 0; i < 36; i++)
        crown(
          rand() * 9 - 5,
          rand() * 1.25,
          backdrop + rand() * 2,
          1,
          false,
          true,
        );
    } else {
      for (let i = 0; i < 5; i++)
        tree(i * 2 - 5, backdrop + Math.cos(i), 2.6 + rand(), true);
    }
    for (const x of [-4.05, 3.64])
      crown(x, 0.36, 4.25, 0.53, area % 2 === 0, true);
  }
  for (let i = 0; i < 36; i++) {
    const x = i % 2 ? -6.8 - rand() * 9 : 7.4 + rand() * 9,
      z = rand() * 19 - 14;
    crown(x, 0.63, z, 1.1 + rand(), i % 8 === 1, true);
  }
  for (let i = 0; i < 56; i++) {
    const x = rand() * 48 - 24,
      z = -12 - rand() * 13;
    box("#366348", x, 1, z, 0.44, 4, 0.44);
    crown(x, 2 + rand() * 5, z, 2.35, i % 9 === 1, true);
  }
  for (let i = 0; i < 42; i++) {
    const a = i * 0.83,
      r = 7.5 + rand() * 1.4;
    const x = Math.cos(a) * r,
      z = Math.sin(a) * r * 0.67;
    if (path(x, z) || Math.abs(x) < 5.65) continue;
    crown(x, 0.45, z, 0.54 + rand() * 0.46, false, true);
  }
  // split bamboo fences and amber lanterns
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const x = side * (3.4 + i * 0.72),
        z = 5.78 - i * 0.15;
      box(wood, x, 0.49, z, 0.19, 1.04, 0.18);
      box("#ffbf65", x, 0.99, z, 0.2, 0.08, 0.19);
      if (i < 5)
        for (const y of [0.42, 0.77])
          box(
            bamboo,
            x + side * 0.36,
            y,
            z - 0.075,
            0.86,
            0.13,
            0.14,
            0,
            side * 0.208,
          );
      if (!i) {
        box("#683a2b", x, 1.46, z, 0.44, 0.13, 0.43);
        box("#ffb92f", x, 1.23, z, 0.35, 0.4, 0.35);
        box("#fff89b", x, 1.23, z, 0.23, 0.42, 0.39);
        box(wood, x, 1.59, z, 0.24, 0.14, 0.25);
      }
    }
  }
  for (let i = 0; i < 1720; i++) {
    const x = rand() * 21 - 10.5,
      z = rand() * 16 - 10;
    if (path(x, z) || beds.some((p) => Math.hypot(x - p.x, z - p.z) < 0.56))
      continue;
    const edge = Math.abs(x) > 4.65 || Math.abs(z) > 4.8;
    const h = (0.05 + rand() * 0.13) * (edge ? 1.55 : 1);
    const color = pick(["#5e9b30", "#7fb136", "#b8d94b", "#d5e765"]);
    box(color, x, h / 2, z, 0.065, h, 0.06, 0, 0, 0.3);
    box(color, x + 0.08, h * 0.37, z, 0.06, h * 0.76, 0.055, 0, 0, -0.45);
    if (edge && i % 4 === 0) {
      box("#347241", x, h, z, 0.05, h * 2, 0.05);
      box(
        pick(["#ffdb4d", "#fffcd7", "#ff7070", "#ff94b3", "#a298ed"]),
        x,
        h * 2,
        z,
        0.19,
        0.14,
        0.17,
      );
    }
  }
  // Lilies, grassy banks and broken reflections carry depth through the foreground.
  for (let i = 0; i < 90; i++) {
    const x = rand() * 28 - 14,
      z = 6.35 + rand() * 3.35;
    if (Math.abs(x - 0.55) < 1.28) continue;
    if (i % 3 === 0) {
      box("#307e61", x, -0.35, z, 0.47, 0.05, 0.48, 0, i);
      box("#86c84c", x, -0.31, z, 0.45, 0.035, 0.4, 0, i);
      if (i % 2 === 0) box("#ffd0bd", x, -0.22, z, 0.21, 0.18, 0.22, 0, 0.4);
    } else box("#187d8d", x, -0.38, z, 0.7, 0.012, 0.16);
  }
  for (let i = 0; i < 130; i++) {
    const x = rand() * 28 - 14,
      z = 10 + rand() * 7;
    if (Math.abs(x - 0.55) < 1.22) continue;
    if (i % 4 === 0) crown(x, 0.39, z, 0.83, false, true);
    else box(pick(["#70ba42", "#519c42", "#67ab34"]), x, 0, z, 0.7, 0.08, 0.42);
  }
  tree(-5, 12, 3.9, true);
  tree(6, 13, 4.1);
  for (let i = 0; i < 35; i++)
    box(
      "#e7af67",
      0.55 + Math.sin(i * 0.25) * 0.4,
      0,
      10 + i * 0.18,
      1.7,
      0.045,
      0.2,
    );
  return parts;
}
