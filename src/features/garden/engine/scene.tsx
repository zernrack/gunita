import { Canvas, useThree, useFrame } from "@react-three/fiber";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useMemo,
  type RefObject,
} from "react";
import {
  BoxGeometry,
  Box3,
  Group,
  InstancedMesh,
  MeshLambertMaterial,
  Object3D,
  Plane,
  Raycaster,
  Sphere,
  Vector2,
  Vector3,
  type OrthographicCamera,
} from "three";
import {
  beds,
  clearing,
  clearings,
  nearestBed,
  type PublicFlower,
  species,
} from "../model";
import { landscape, turf } from "./landscape";
import { blossom } from "./botany";
import { orbit, type Controls } from "./orbit";

import { Living } from "./living";
import {
  approach,
  house,
  keeperPath,
  type Sanctuary,
  type Visit,
} from "../sanctuary";
export type SceneProps = {
  sanctuary: Sanctuary;
  enter: (visit: Visit) => void;
  area: number;
  el: HTMLElement;
  controls: RefObject<Controls | null>;
  flowers: PublicFlower[];
  planting: boolean;
  latest?: string;
  highlight?: string;
  quiet: boolean;
  pick: (i: number) => void;
  fail: () => void;
  ready: () => void;
};

function Country({
  texture,
  area,
}: {
  texture: ReturnType<typeof turf>;
  area: number;
}) {
  const parts = useMemo(() => landscape(area), [area]);

  const boxes = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const batch = boxes.current!;
    parts.forEach(({ matrix, color }, i) => {
      batch.setMatrixAt(i, matrix);
      batch.setColorAt(i, color);
    });
    batch.instanceMatrix.needsUpdate = true;
    batch.computeBoundingSphere();
    if (batch.instanceColor) batch.instanceColor.needsUpdate = true;
  }, [parts]);
  return (
    <>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, -9]}>
        <planeGeometry args={[48, 30]} />
        <meshLambertMaterial map={texture} />
      </mesh>
      <instancedMesh ref={boxes} args={[undefined, undefined, parts.length]}>
        <boxGeometry />
        <meshLambertMaterial />
      </instancedMesh>
    </>
  );
}
function models() {
  const group = new Group();
  const material = new MeshLambertMaterial({ vertexColors: true });
  const meshes = species.map(
    (name) => new InstancedMesh(blossom(name), material, 1),
  );
  const motes = new InstancedMesh(
    new BoxGeometry(0.065, 0.065, 0.065),
    new MeshLambertMaterial({ color: "#fffca1", emissive: "#ffd033" }),
    clearing.lights,
  );
  group.add(...meshes, motes);
  const temp = new Object3D(),
    counts = species.map(() => 0);
  function reserve(flowers: PublicFlower[]) {
    // Allocate once per species and grow only when a fixture exceeds the current batch.
    for (const [i, name] of species.entries()) {
      const batch = meshes[i];
      const n = flowers.filter((f) => f.species === name).length;
      if (n > batch.instanceMatrix.count) {
        const next = new InstancedMesh(batch.geometry, batch.material, n);
        group.remove(batch);
        batch.dispose();
        meshes[i] = next;
        group.add(next);
      }
      meshes[i].frustumCulled = false;
    }
  }
  let selected: string | undefined,
    selectedAt = 0;
  function animate(
    flowers: PublicFlower[],
    t: number,
    elapsed: number,
    quiet: boolean,
    latest?: string,
    highlight?: string,
  ) {
    if (highlight !== selected) {
      selected = highlight;
      selectedAt = t;
    }
    const lift = quiet ? 1 : Math.min(1, (t - selectedAt) / 0.18);
    counts.fill(0);
    for (const f of flowers) {
      const i = species.indexOf(f.species),
        batch = meshes[i],
        index = counts[i]++;
      const phase = f.x * 2 + f.z;
      const growth = f.id === latest ? Math.min(1, elapsed / 0.85) : 1;
      const rise =
        0.09 +
        0.91 * (1 - Math.pow(1 - growth, 3)) +
        0.17 * Math.sin(Math.PI * growth);
      const scale =
        (f.state === "ghost"
          ? 0.74
          : f.id === highlight
            ? 1 + 0.13 * lift
            : 1) * rise;
      temp.position.set(f.x, 0, f.z);
      temp.rotation.set(
        0.09,
        0.48 * Math.sin(phase),
        quiet ? 0 : Math.sin(t * 1.5 + phase) * 0.033,
      );
      temp.scale.set(scale, scale, scale);
      temp.updateMatrix();
      batch.setMatrixAt(index, temp.matrix);
    }
    for (let i = 0; i < counts.length; i++) {
      const mesh = meshes[i];
      mesh.count = counts[i];
      mesh.instanceMatrix.needsUpdate = true;
    }
    const lights = motes;
    lights.frustumCulled = false;
    for (let i = 0; i < lights.count; i++) {
      temp.position.set(
        Math.sin(i * 21) * 6 + Math.sin(i + t * 0.45) * 0.5,
        1.1 + Math.cos(i + t * 0.7) * 0.83,
        Math.cos(i * 15) * 4,
      );
      temp.scale.setScalar(0.7 + 0.6 * Math.sin(i + t * 1.8));
      temp.updateMatrix();
      lights.setMatrixAt(i, temp.matrix);
    }
    lights.instanceMatrix.needsUpdate = true;
  }

  return {
    group,
    reserve,
    animate,
    dispose() {
      for (const mesh of [...meshes, motes]) {
        mesh.geometry.dispose();
        mesh.dispose();
      }
      material.dispose();
      motes.material.dispose();
    },
  };
}
function bind(ref: SceneProps["controls"], controller: Controls | null) {
  ref.current = controller;
}
function setBloom(canvas: HTMLCanvasElement, status: string) {
  if (canvas.dataset.bloom !== status) canvas.dataset.bloom = status;
}
function Shadows({ flowers }: { flowers: PublicFlower[] }) {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current!,
      obj = new Object3D();
    obj.rotation.x = -Math.PI / 2;
    flowers.forEach(({ x, z }, i) => {
      obj.position.set(x + 0.06, 0.025, z);
      obj.updateMatrix();
      mesh.setMatrixAt(i, obj.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [flowers]);
  return (
    <instancedMesh
      ref={ref}
      args={[undefined, undefined, flowers.length]}
      frustumCulled={false}
    >
      <circleGeometry args={[0.54, 12]} />
      <meshBasicMaterial color="#344726" transparent opacity={0.42} />
    </instancedMesh>
  );
}
function World(props: SceneProps & { texture: ReturnType<typeof turf> }) {
  const { el, controls, quiet, flowers, latest, highlight, planting } = props;
  const { camera, gl, size, invalidate } = useThree();
  const live = useRef(props);
  const garden = useMemo(() => models(), []);
  const moving = useRef(true);
  const clock = useRef(0);
  const bloom = useRef({ id: latest, elapsed: 1 });

  useLayoutEffect(() => {
    live.current = props;
    if (bloom.current.id !== latest) bloom.current = { id: latest, elapsed: 0 };
    if (quiet) bloom.current.elapsed = 1;
    invalidate();
  }, [props, latest, quiet, invalidate]);
  useEffect(() => () => garden.dispose(), [garden]);
  useLayoutEffect(() => {
    garden.reserve(flowers);
  }, [flowers, garden]);
  const keeperX = useRef<number>(keeperPath.start);
  // Keep the orbit untouched while framing the visit in the space beside the dialog.
  const transition = useRef({ porch: 0, detail: 0 });
  const resize = useRef<() => void>(() => {});
  useLayoutEffect(() => {
    const lens = camera as OrthographicCamera;
    const ray = new Raycaster(),
      plane = new Plane(new Vector3(0, 1, 0), 0);
    const point = new Vector3(),
      target = new Sphere();
    const hut = new Box3(
      new Vector3(house.x - 2.42, 0, house.z - 2),
      new Vector3(house.x + 2.42, 4.35, house.z + 2),
    );
    const controller = orbit(
      el,
      (view, index) => {
        function place() {
          const focus =
            index === undefined || view.zoom <= 1 ? undefined : beds[index];
          const { porch, detail } = transition.current;
          const ease = (v: number) => v * v * (3 - 2 * v);
          const mix = (a: number, b: number, w = ease(porch)) =>
            a + (b - a) * w;
          const close = ease(detail);
          const width = el.clientWidth,
            height = el.clientHeight;
          const wide = width >= 560 && width >= height;
          const freeW = wide ? width - Math.min(390, width * 0.46) - 12 : width;
          const freeH = wide
            ? height
            : height - Math.min(440, height * 0.56) - 8;
          const scale = mix(
            view.zoom * Math.min(width / 12, height / 14.5),
            Math.min(
              freeW / mix(7.7, 3.4, close),
              freeH / mix(6.8, 3.3, close),
            ),
          );
          const yaw = mix(view.yaw, mix(0.16, -0.52, close)),
            pitch = mix(view.pitch, mix(0.46, 0.21, close));
          const shiftX = ((width - freeW) * ease(porch)) / 2 / scale,
            shiftY = ((height - freeH) * ease(porch)) / 2 / scale;
          const x =
              mix(focus?.x ?? 0, mix(house.x, keeperPath.start, close)) +
              shiftX * Math.cos(yaw) +
              shiftY * Math.sin(pitch) * Math.sin(yaw),
            y = mix(0.55, mix(2.29, 0.95, close)) - shiftY * Math.cos(pitch),
            z =
              mix(focus?.z ?? 0, mix(house.z + 1.3, keeperPath.z, close)) -
              shiftX * Math.sin(yaw) +
              shiftY * Math.sin(pitch) * Math.cos(yaw);
          const d = 24 * Math.cos(pitch);
          lens.position.set(
            x + Math.sin(yaw) * d,
            y + 24 * Math.sin(pitch),
            z + d * Math.cos(yaw),
          );
          lens.lookAt(x, y, z);
          lens.zoom = scale;
          // Clip foreground branches only during the Keeper portrait.
          lens.near = mix(0.1, 18, close);
          lens.updateProjectionMatrix();
          lens.updateMatrixWorld();
          invalidate();
        }
        resize.current = place;
        place();
      },
      (x, y) => {
        ray.setFromCamera(new Vector2(x, y), lens);
        let first = Infinity,
          id = -1;
        for (const flower of live.current.flowers) {
          target.center.set(flower.x, 0.96, flower.z);
          target.radius = 0.66;
          if (ray.ray.intersectSphere(target, point)) {
            const d = point.distanceTo(ray.ray.origin);
            if (d < first) {
              first = d;
              id = Number(flower.id);
            }
          }
        }
        if (transition.current.porch > 0) return;
        if (id < 0 && !live.current.area && !live.current.planting) {
          target.center.set(keeperX.current, 1, keeperPath.z);
          if (
            live.current.sanctuary.keeper.visible &&
            ray.ray.intersectsSphere(target)
          )
            return live.current.enter("keeper");
          if (ray.ray.intersectsBox(hut)) return live.current.enter("house");
        }
        if (id < 0 && ray.ray.intersectPlane(plane, point)) {
          const index = nearestBed(point, live.current.area);
          if (
            live.current.planting ||
            live.current.flowers.some(
              (f) =>
                Number(f.id) === index &&
                Math.hypot(f.x - point.x, f.z - point.z) < 0.57,
            )
          )
            id = index;
        }
        live.current.pick(id);
      },
    );
    bind(controls, controller);
    const lost = () => live.current.fail();
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", lost);
    live.current.ready();
    return () => {
      canvas.removeEventListener("webglcontextlost", lost);
      controller.dispose();
      bind(controls, null);
    };
  }, [camera, controls, el, gl, invalidate]);
  useLayoutEffect(() => {
    resize.current();
  }, [size]);
  useEffect(() => {
    let visible = true;
    function update() {
      moving.current = visible && !document.hidden;
      if (moving.current) invalidate();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", update);
    update();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [el, invalidate]);
  useFrame(({ gl }, delta) => {
    const dt = Math.min(delta, 0.05);
    const focus = transition.current;
    const porch = approach(focus.porch, !!props.sanctuary.visit, quiet, dt);
    const detail = approach(
      focus.detail,
      props.sanctuary.visit === "keeper",
      quiet,
      dt,
    );
    if (porch !== focus.porch || detail !== focus.detail) {
      focus.porch = porch;
      focus.detail = detail;
      resize.current();
    }
    const destination = props.sanctuary.visit;
    const phase =
      porch === 0
        ? "garden"
        : porch === 1 &&
            destination &&
            detail === Number(destination === "keeper")
          ? destination
          : "moving";
    if (gl.domElement.dataset.focus !== phase)
      gl.domElement.dataset.focus = phase;
    const b = bloom.current;
    if (moving.current && !quiet) {
      clock.current += dt;
      b.elapsed += dt;
    }
    const t = clock.current;
    const status =
      latest !== undefined && b.elapsed < 0.85 ? "opening" : "resting";
    setBloom(gl.domElement, status);
    garden.animate(flowers, t, b.elapsed, quiet, latest, highlight);
    if (moving.current && !quiet) invalidate();
  });
  return (
    <>
      <color attach="background" args={["#ffdba0"]} />
      <fog attach="fog" args={["#ffe6ba", 28, 46]} />
      <hemisphereLight args={["#fff7ed", "#ffc1a1", 1.75]} />
      <directionalLight position={[-8, 14, 5]} color="#fff5d7" intensity={2} />
      <Country area={props.area} texture={props.texture} />
      <Living
        state={props.sanctuary}
        area={props.area}
        clock={clock}
        quiet={quiet}
        latest={latest}
        flowers={flowers}
        track={(x) => {
          keeperX.current = x;
        }}
      />
      <group visible={props.sanctuary.visit !== "keeper"}>
        <primitive object={garden.group} />
        <Shadows flowers={flowers} />
      </group>
      {!props.sanctuary.visit &&
        flowers
          .filter((f) => f.state === "ghost" || f.id === highlight)
          .map((f) => (
            <group
              key={f.id}
              position={[f.x, 0.025, f.z]}
              rotation-x={-Math.PI / 2}
            >
              <mesh>
                <ringGeometry args={[0.61, 0.69, 24]} />
                <meshBasicMaterial color="#fff5a0" />
              </mesh>
            </group>
          ))}
      {planting &&
        beds.map(({ x, z }, i) =>
          !clearings[props.area].slots.includes(i) ||
          flowers.some((f) => f.id === String(i)) ? null : (
            <mesh key={i} rotation-x={-Math.PI / 2} position={[x, 0.035, z]}>
              <ringGeometry args={[0.42, 0.51, 12]} />
              <meshBasicMaterial color="#fff6ac" />
            </mesh>
          ),
        )}
    </>
  );
}
export default function Scene(props: SceneProps) {
  const texture = useMemo(() => {
    try {
      return turf();
    } catch {
      return null;
    }
  }, []);
  const { fail } = props;
  useEffect(() => {
    if (!texture) {
      fail();
      return;
    }
    return () => texture.dispose();
  }, [texture, fail]);
  if (!texture) return null;
  return (
    <Canvas
      orthographic
      frameloop="demand"
      dpr={0.82}
      gl={{ antialias: false, alpha: false, powerPreference: "low-power" }}
      camera={{ near: 0.1, far: 80 }}
    >
      <World {...props} texture={texture} />
    </Canvas>
  );
}
