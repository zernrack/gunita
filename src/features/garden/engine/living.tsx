import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import { InstancedMesh, Matrix4, Object3D } from "three";
import { blocks } from "./botany";
import {
  behavior,
  house,
  keeperPath,
  pathOffset,
  presets,
  type Appearance,
  type Sanctuary,
} from "../sanctuary";
import type { PublicFlower } from "../model";

// Local units. Limbs rotate around their own origin at shoulder or hip height.
function character(a: Appearance) {
  const skin = presets.skin[a.skin],
    hair = presets.shade[a.shade],
    cloth = presets.fabric[a.fabric];
  const { box, parts } = blocks();
  const cream = "#fff0b2",
    ink = "#341c28",
    bib = a.outfit === "Overalls";
  box(cloth, 0, 0.53, 0, 0.5, 0.48, 0.36);
  box(bib ? cream : cloth, 0, 0.76, 0, 0.49, 0.22, 0.35);
  box(cream, 0, 0.56, 0.2, 0.2, 0.11, 0.04);
  box(skin, 0, 1.15, 0, 0.73, 0.65, 0.59);
  box(hair, 0, 1.48, 0, 0.82, 0.21, 0.68);
  box(hair, 0, 1.3, -0.27, 0.77, 0.48, 0.23);
  box(hair, -0.17, 1.37, 0.31, 0.36, 0.19, 0.08);
  box(hair, 0.11, 1.4, 0.32, 0.17, 0.15, 0.08);
  for (const d of [-1, 1]) {
    box(
      hair,
      d * 0.36,
      a.hair === "Bob" ? 1.13 : 1.32,
      0,
      0.13,
      a.hair === "Bob" ? 0.68 : 0.29,
      0.62,
    );
    box(ink, d * 0.16, 1.14, 0.31, 0.082, 0.14, 0.04);
    box("#fff7cf", d * 0.16, 1.18, 0.337, 0.036, 0.04, 0.02);
    box("#e67467", d * 0.26, 1.02, 0.31, 0.13, 0.064, 0.038);
    box(cloth, d * 0.15, 0.753, 0.188, 0.08, 0.22, 0.034);
    box("#ffd452", d * 0.15, 0.68, 0.21, 0.065, 0.06, 0.035);
  }
  box("#773137", 0, 0.97, 0.31, 0.105, 0.03, 0.03);
  for (const d of [-1, 1]) {
    box("#773137", 0.063 * d, 0.989, 0.31, 0.027, 0.035, 0.03);
    box(hair, 0.166 * d, 1.255, 0.312, 0.12, 0.032, 0.035, 0, 0, -0.09 * d);
    box(skin, 0.378 * d, 1.088, 0, 0.12, 0.15, 0.15);
    box("#ffbc49", 0.409 * d, 1.01, 0.069, 0.06, 0.064, 0.055);

    box("#f9ba4a", 0.16 * d, 0.446, 0.19, 0.085, 0.05, 0.03, 0, 0, 0.8);
    box(
      "#ffe692",
      0.055 * d,
      0.844,
      0.207,
      0.115,
      0.092,
      0.045,
      0,
      0,
      d * 0.67,
    );
  }
  box(cloth, 0, 0.56, 0.23, 0.15, 0.066, 0.03);
  box("#ffcd59", 0, 0.56, 0.25, 0.046, 0.046, 0.02, 0, 0, 0.78);
  if (a.hair === "Bob")
    for (const d of [-1, 1]) {
      box(hair, d * 0.329, 1.23, 0.32, 0.073, 0.25, 0.065);
      box(hair, d * 0.377, 0.865, 0.07, 0.155, 0.145, 0.34);
    }
  if (!bib) box(cloth, 0, 0.366, 0, 0.63, 0.17, 0.44);
  if (a.hair === "Bun") box(hair, 0, 1.63, -0.28, 0.4, 0.4, 0.4);
  if (a.accessory === "Salakot") {
    for (let i = 0; i < 4; i++)
      box(
        i === 1 ? "#b46a32" : "#ffc651",
        0,
        1.54 + i * 0.086,
        -0.05,
        1.16 - i * 0.26,
        0.095,
        1 - i * 0.22,
      );
    for (let i = -4; i <= 4; i++) {
      box(
        i % 2 ? "#f09c36" : "#ffdd76",
        i * 0.115,
        1.54,
        0.46,
        0.096,
        0.067,
        0.022,
      );
      if (Math.abs(i) < 4)
        box("#ffdd76", i * 0.115, 1.72, 0.237, 0.06, 0.062, 0.021);
    }
    box("#8b442e", 0, 1.89, -0.05, 0.1, 0.1, 0.1);
  }
  if (a.accessory !== "None") {
    box("#fff9de", 0.34, 1.49, 0.39, 0.28, 0.11, 0.1);
    box("#fff9de", 0.34, 1.49, 0.39, 0.11, 0.28, 0.1);
    box("#ff9932", 0.34, 1.49, 0.46, 0.11, 0.11, 0.07);
  }
  const arm = blocks(),
    leg = blocks();
  arm.box(cream, 0, -0.08, 0, 0.17, 0.21, 0.26);
  arm.box(skin, 0, -0.245, 0, 0.15, 0.19, 0.18);
  leg.box(bib ? cloth : ink, 0, -0.13, 0, 0.185, 0.29, 0.24);
  leg.box("#653730", 0, -0.275, 0.04, 0.21, 0.13, 0.32);
  leg.box(cream, 0, -0.178, 0.03, 0.18, 0.06, 0.22);
  leg.box("#b66b38", 0, -0.254, 0.155, 0.16, 0.045, 0.075);
  const shadow = blocks();
  shadow.box("#946037", 0, 0.012, 0, 0.79, 0.014, 0.37);
  shadow.box("#865832", 0, 0.019, 0, 0.52, 0.014, 0.49);
  return { shadow: shadow.parts, parts, arm: arm.parts, leg: leg.parts };
}
function scenery(area: number, lit: boolean) {
  const { box, parts } = blocks();
  if (area === 0) {
    const { x, z } = house;
    const post = x - 1.9;
    box("#513131", post, 2.66, z + 2, 0.05, 0.68, 0.05);
    box("#652828", post, 2.42, z + 2, 0.52, 0.12, 0.5);
    box(lit ? "#ff9323" : "#704940", post, 2.1, z + 2, 0.46, 0.55, 0.44);
    box(lit ? "#fff594" : "#bd7d52", post, 2.1, z + 2, 0.28, 0.57, 0.47);
    box("#642b25", post, 1.8, z + 2, 0.44, 0.1, 0.42);
    box("#f14637", post, 1.65, z + 2, 0.07, 0.24, 0.07);
    // Crimson calendar, tear-off page and a brass latch
    box("#a92739", x + 0.79, 2.08, z + 1.82, 0.57, 0.7, 0.08);
    box("#fff4ce", x + 0.79, 2.01, z + 1.88, 0.52, 0.5, 0.05);
    box("#743131", x + 0.75, 2.14, z + 1.92, 0.1, 0.069, 0.04);
    box("#743131", x + 0.79, 1.86, z + 1.92, 0.2, 0.055, 0.04);
    box("#743131", x + 0.79, 2.01, z + 1.92, 0.09, 0.31, 0.04);
    box("#f9bf4d", x, 1.94, z + 1.36, 0.23, 0.21, 0.09);
    box("#f9bf4d", x, 2.09, z + 1.36, 0.14, 0.12, 0.05);
    for (const s of [-1, 1]) {
      const u = x + 1.25 * s;
      box("#a5432f", u, 1.26, z + 1.95, 0.5, 0.45, 0.43);
      box("#ff8746", u, 1.43, z + 1.95, 0.57, 0.12, 0.47);
      for (let i = -1; i <= 1; i++) {
        box(
          "#429344",
          u + i * 0.18,
          1.59,
          z + 2,
          0.21,
          0.32,
          0.22,
          0,
          0,
          -i * 0.6,
        );
        box(
          i ? "#ff6685" : "#ffdbc4",
          u + i * 0.22,
          1.77 - Math.abs(i) * 0.07,
          z + 2,
          0.18,
          0.18,
          0.19,
        );
      }
    }
  }
  return parts;
}
function windChime() {
  const { box, parts } = blocks();
  box("#79392a", 0, -0.12, 0, 0.54, 0.1, 0.23);
  for (let i = -1; i <= 1; i++) {
    box("#ffe270", 0.16 * i, -0.39, 0, 0.069, 0.45 + i * 0.09, 0.07);
  }
  box("#c73748", 0, -0.77, 0, 0.13, 0.24, 0.05);
  return parts;
}
function wing(color: string) {
  const { box, parts } = blocks();
  box("#473042", 0.12, 0, 0, 0.23, 0.044, 0.26);
  box(color, 0.12, 0, 0, 0.17, 0.06, 0.2);
  box("#fff8ce", 0.08, 0, 0.14, 0.12, 0.05, 0.11);
  return parts;
}
export function Living({
  state,
  area,
  clock,
  quiet,
  latest,
  flowers,
  track,
}: {
  state: Sanctuary;
  area: number;
  clock: RefObject<number>;
  quiet: boolean;
  latest?: string;
  flowers: PublicFlower[];
  track: (x: number) => void;
}) {
  const { keeper, visit, lit, chime } = state;
  const model = useMemo(() => character(keeper), [keeper]);
  const porch = useMemo(() => scenery(area, lit), [area, lit]);
  const decor = useMemo(() => {
    const grass = blocks();
    for (let i = 0; i < 5; i++)
      grass.box(
        i % 2 ? "#8ec349" : "#5da64e",
        0.11 * i,
        0.18,
        0,
        0.09,
        0.41,
        0.09,
        0,
        0,
        0.24 * (2 - i),
      );
    return {
      bell: windChime(),
      leaf: grass.parts,
      wings: wing(
        [
          "#ff9c31",
          "#ffe675",
          "#ff95ab",
          "#83deef",
          "#f6fa93",
          "#fff3ba",
          "#cc93ff",
          "#7fe3ab",
          "#fd80ac",
        ][area],
      ),
    };
  }, [area]);
  const mesh = useRef<InstancedMesh>(null);
  const times = useRef({
    plant: -Infinity,
    chime: -Infinity,
    last: latest,
    ring: chime,
    walk: 0,
  });
  useLayoutEffect(() => {
    const s = times.current;
    if (latest !== s.last) {
      s.plant = latest !== undefined && !quiet ? clock.current : -Infinity;
      s.last = latest;
    }
    if (s.ring !== chime) {
      s.ring = chime;
      s.chime = chime ? clock.current : -Infinity;
    }
    if (quiet) {
      s.plant = s.chime = -Infinity;
    }
  }, [latest, chime, clock, quiet]);
  const tools = useMemo(
    () => ({ root: new Object3D(), joint: new Object3D(), m: new Matrix4() }),
    [],
  );
  useFrame(({ gl }, delta) => {
    const t = clock.current,
      s = times.current,
      elapsed = t - s.plant;
    const batch = mesh.current!,
      { root, joint, m } = tools;
    let n = 0;
    function draw(parts: ReturnType<typeof blocks>["parts"], parent?: Matrix4) {
      for (const part of parts) {
        batch.setMatrixAt(
          n,
          parent ? m.multiplyMatrices(parent, part.matrix) : part.matrix,
        );
        batch.setColorAt(n++, part.color);
      }
    }
    function place(x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) {
      joint.position.set(x, y, z);
      joint.rotation.set(rx, ry, rz, "YXZ");
      joint.updateMatrix();
      return joint.matrix;
    }
    draw(porch);
    if (!area)
      draw(
        decor.bell,
        place(
          house.x + 1.82,
          2.95,
          house.z + 2,
          0,
          0,
          t - s.chime < 1.6
            ? Math.sin((t - s.chime) * 14) * (1 - (t - s.chime) / 1.6) * 0.62
            : 0,
        ),
      );
    const action = behavior(t, elapsed, quiet, !!visit, s.walk);
    if (visit) s.walk = 0;
    else if (!quiet && action !== "celebrate") s.walk += Math.min(0.05, delta);
    const walking = action === "walk";
    const x = keeperPath.start + (visit ? 0 : pathOffset(s.walk));
    track(x);
    const visible = keeper.visible;
    const status = visible ? action : "hidden";
    if (gl.domElement.dataset.keeper !== status)
      gl.domElement.dataset.keeper = status;
    if (visible) {
      const stride = walking ? Math.sin(s.walk * 10) : 0;
      const joy =
        action === "celebrate"
          ? Math.abs(Math.sin((elapsed * Math.PI * 3) / 1.65))
          : 0;
      root.position.set(
        x,
        0.018 +
          joy * 0.24 +
          Math.abs(stride) * 0.064 +
          (quiet ? 0 : 0.018 * (1 + Math.sin(t * 2))),
        keeperPath.z,
      );
      root.rotation.set(
        0,
        walking ? 1.15 * Math.sin((((s.walk % 26) - 18) * Math.PI) / 4) : 0.12,
        0,
      );
      root.updateMatrix();
      draw(model.shadow, place(x, 0, keeperPath.z));
      draw(model.parts, root.matrix);
      for (let side = -1; side <= 1; side += 2) {
        const wave =
          action === "welcome" && side === 1
            ? 2.24 + Math.sin(t * 11) * 0.44
            : 0;
        draw(
          model.arm,
          place(
            0.329 * side,
            0.8,
            0,
            stride * side,
            0,
            side * (0.1 + wave + joy * 2.25),
          ).premultiply(root.matrix),
        );
        draw(
          model.leg,
          place(0.13 * side, 0.34, 0, -stride * side * 0.55).premultiply(
            root.matrix,
          ),
        );
      }
    }
    const flower =
      elapsed < 2.4 ? flowers.find((f) => f.id === latest) : undefined;
    for (let i = 0; i < 2; i++) {
      const a = t * 0.65 + i * 3;
      const bx = flower ? flower.x + Math.cos(a) * 0.8 : Math.cos(a) * 3.9;
      const bz = flower
        ? flower.z + Math.sin(a) * 0.55
        : Math.sin(a * 1.3) * 2.8;
      if (!visit)
        for (let side = -1; side <= 1; side += 2)
          draw(
            decor.wings,
            place(
              bx,
              2.25 + 0.34 * Math.cos(3 * a),
              bz,
              0,
              a + (side < 0 ? Math.PI : 0),
              -0.65 - 0.53 * Math.sin(t * 13),
            ),
          );
      draw(
        decor.leaf,
        place(i ? 4.83 : -5.1, 0.02, 2, 0, 0, Math.sin(a * 2) * 0.2),
      );
    }
    batch.count = n;
    batch.instanceMatrix.needsUpdate = true;
    if (batch.instanceColor) batch.instanceColor.needsUpdate = true;
  });
  return (
    <instancedMesh
      ref={mesh}
      args={[undefined, undefined, 192]}
      frustumCulled={false}
    >
      <boxGeometry />
      <meshLambertMaterial />
    </instancedMesh>
  );
}
