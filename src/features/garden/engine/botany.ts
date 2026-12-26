import { BoxGeometry, Color, Euler, Matrix4, Quaternion, Vector3 } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { Float32BufferAttribute } from "three";
import type { Species } from "../model";

export type Block = { matrix: Matrix4; color: Color };
export function blocks() {
  const parts: Block[] = [];
  function box(
    color: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    rx = 0,
    ry = 0,
    rz = 0,
  ) {
    const matrix = new Matrix4().compose(
      new Vector3(x, y, z),
      new Quaternion().setFromEuler(new Euler(rx, ry, rz, "YXZ")),
      new Vector3(w, h, d),
    );
    parts.push({ matrix, color: new Color(color) });
  }
  return { parts, box };
}
// Local origin is the stem foot. Heads tilt toward the sun, never toward the camera.
export function blossom(name: Species) {
  const { parts, box } = blocks();
  const height = name === "Sunflower" ? 1.58 : name === "Daisy" ? 1.02 : 1.24;
  box("#295638", 0, height / 2, 0, 0.095, height, 0.095);
  for (const sign of [-1, 1]) {
    const y = 0.32 + (sign + 1) * 0.095;
    box("#247449", sign * 0.2, y, 0, 0.5, 0.14, 0.27, 0, 0, sign * 0.54);
    box("#7cb833", sign * 0.34, y + 0.13, 0, 0.31, 0.1, 0.2, 0, 0, sign * 0.54);
  }
  function whorl(
    n: number,
    r: number,
    length: number,
    w: number,
    h: number,
    color: string,
    alt: string,
    offset = 0,
    lift = 0,
    tilt = 0,
  ) {
    for (let i = 0; i < n; i++) {
      const a = (i * Math.PI * 2) / n + offset;
      box(
        i % 2 ? alt : color,
        Math.sin(a) * r,
        height + lift,
        Math.cos(a) * r,
        w,
        h,
        length,
        tilt,
        a,
      );
    }
  }
  switch (name) {
    case "Sunflower":
    case "Daisy": {
      const sun = name === "Sunflower";
      const petal = sun ? "#ffbb13" : "#fff8dd";
      whorl(
        12,
        0.37,
        0.49,
        sun ? 0.21 : 0.16,
        0.12,
        petal,
        sun ? "#ff8b0e" : "#f7d4bc",
        0.14,
        -0.05,
        0.18,
      );
      whorl(
        10,
        0.32,
        0.4,
        0.16,
        0.11,
        sun ? "#ffe336" : "#fffef1",
        petal,
        0,
        0.04,
        -0.13,
      );
      box(sun ? "#693222" : "#f49a0b", 0, height + 0.1, 0, 0.4, 0.22, 0.4);
      box(
        sun ? "#a24e20" : "#ffdf4b",
        0,
        height + 0.22,
        0,
        0.29,
        0.05,
        0.29,
        0.0,
        0.5,
      );
      break;
    }
    case "Rose":
      whorl(7, 0.29, 0.23, 0.34, 0.34, "#c71845", "#f53859", 0, 0, -0.45);
      whorl(6, 0.21, 0.18, 0.25, 0.31, "#ff5362", "#ec103b", 0.36, 0.17, -0.25);
      whorl(4, 0.1, 0.13, 0.19, 0.18, "#ff8383", "#b20f3e", 0.8, 0.28);
      break;
    case "Tulip":
      whorl(6, 0.2, 0.22, 0.26, 0.47, "#fa454e", "#ff884c", 0, 0.04, -0.24);
      whorl(3, 0.22, 0.14, 0.23, 0.3, "#ffac76", "#ff6550", 0.5, 0.27, 0.3);
      break;
    case "Sampaguita":
      whorl(7, 0.26, 0.46, 0.28, 0.16, "#ffefce", "#fffdfa", 0, 0, -0.31);
      whorl(5, 0.16, 0.3, 0.2, 0.15, "#fffdee", "#ffebaf", 0.42, 0.14, -0.38);
      box("#ffc54d", 0, height + 0.19, 0, 0.16, 0.12, 0.16);
      break;
    case "Lavender":
      for (const side of [-1, 0, 1]) {
        box(
          "#3e7847",
          side * 0.14,
          0.77,
          0,
          0.06,
          0.85,
          0.06,
          0,
          0,
          -side * 0.34,
        );
        for (let j = 0; j < 6; j++) {
          const w = 0.26 - j * 0.024;
          box(
            ["#54228a", "#8142c1", "#ac72ee", "#d6a0fa"][Math.floor(j * 0.66)],
            side * (0.24 + j * 0.035),
            0.94 + j * 0.14 - Math.abs(side) * 0.17,
            (j % 2) * 0.07,
            w,
            0.19,
            w,
            0,
            j,
          );
        }
      }
  }
  const pieces = parts.map(({ matrix, color }) => {
    const g = new BoxGeometry().applyMatrix4(matrix);
    const colors = Array.from({ length: g.attributes.position.count }, () =>
      color.toArray(),
    ).flat();
    g.setAttribute("color", new Float32BufferAttribute(colors, 3));
    return g;
  });
  const model = mergeGeometries(pieces);
  pieces.forEach((p) => p.dispose());
  return model;
}
