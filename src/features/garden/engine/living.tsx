import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import { InstancedMesh, Matrix4, Object3D } from "three";
import { blocks } from "./botany";
import {
  behavior,
  house,
  keeperPath,
  pathOffset,
  type Sanctuary,
} from "../sanctuary";
import type { PublicFlower } from "../model";

import { character } from "./keeper";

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
        visit === "keeper"
          ? -0.45
          : walking
            ? 1.15 * Math.sin((((s.walk % 26) - 18) * Math.PI) / 4)
            : 0.12,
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
