import { it, expect } from "vitest";
import { spots, initial, plant, species } from "@/features/garden/model";

it("keeps fixed spots distinct and within the clearing", () => {
  expect(new Set(spots.map(String)).size).toBe(spots.length);
  for (const [x, y] of spots) {
    expect(x).toBeGreaterThanOrEqual(20);
    expect(x).toBeLessThanOrEqual(82);
    expect(y).toBeGreaterThanOrEqual(35);
    expect(y).toBeLessThanOrEqual(84);
  }
});
it.each([-1, 0, 2, 1.5, NaN, spots.length])(
  "rejects unavailable index %s",
  (i) => {
    expect(plant(initial, i, "Rose")).toBe(initial);
  },
);
it("fills the last spot without overwriting existing flowers or retaining private fields", () => {
  const full = spots.reduce(
    (garden, _, i) => plant(garden, i, "Tulip"),
    initial,
  );
  expect(Object.keys(full)).toHaveLength(spots.length);
  expect(
    Object.values(full).every((name) => name && species.includes(name)),
  ).toBe(true);
  expect(plant(full, 1, "Daisy")).toBe(full);
  expect(Object.keys(initial)).toHaveLength(6);
});

import {
  available,
  beds,
  ground,
  nearestBed,
  atRoot,
  clearing,
  inMeadow,
  sceneFlowers,
} from "@/features/garden/model";
import { bounded } from "@/features/garden/engine/orbit";
import { frame, focus, world } from "@/features/garden/engine/camera";

it("accepts meadow edges, rejects the foreground and snaps only to authored roots", () => {
  expect(inMeadow({ x: 84, y: 92 })).toBe(true);
  expect(inMeadow({ x: 18, y: 37 })).toBe(true);
  for (const point of [
    { x: 23, y: 69 },
    { x: 18, y: 93 },
    { x: NaN, y: 50 },
    { x: Infinity, y: 64 },
    { x: 50, y: 36 },
  ]) {
    expect(inMeadow(point)).toBe(false);
    expect(atRoot(point)).toBe(-1);
  }
  expect(atRoot({ x: 42, y: 51 })).toBe(-1);
  clearing.roots.forEach((p, i) => {
    expect(atRoot(p)).toBe(i);
    expect(inMeadow(p)).toBe(true);
    for (const other of clearing.roots.slice(i + 1))
      expect(Math.hypot(p.x - other.x, p.y - other.y)).toBeGreaterThan(10);
  });
});
it("keeps the last free spot in stable order and declines overflow", () => {
  let garden = initial;
  expect(available(garden)).toEqual([
    1, 3, 5, 6, 8, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23,
  ]);
  for (const i of available(garden).slice(0, -1))
    garden = plant(garden, i, "Rose");
  expect(available(garden)).toEqual([23]);
  expect(available(plant(garden, 23, "Daisy"))).toEqual([]);
});
it("projects only allowlisted public data with stable depth and no duplicate ghost", () => {
  const extra = {
    ...initial,
    signature: "private",
    message: "draft",
    token: "secret",
  };
  const scene = sceneFlowers(extra, 2, "Rose");
  expect(scene).toEqual(sceneFlowers(initial));
  expect(scene).toHaveLength(6);
  expect(JSON.parse(JSON.stringify(scene))).toEqual(scene);
  expect(sceneFlowers({}, 3, "Rose")).toEqual([
    { id: "3", ...ground({ x: 55, y: 51 }), species: "Rose", state: "ghost" },
  ]);
  expect(scene.map((p) => p.z)).toEqual(
    scene.map((p) => p.z).sort((a, b) => a - b),
  );
  for (const p of scene)
    expect(Object.keys(p).sort()).toEqual(["id", "species", "state", "x", "z"]);
});
it("keeps the point under the lens and clamps at the world edges", () => {
  const f = frame(390, 844, 9);
  expect(f.scale).toBe(2);
  expect(frame(390, 844, -1).scale).toBe(1);
  const at = { x: 23, y: 100 };
  const p = world(f, 120, 310, at);
  expect(focus(f, p, at)).toEqual({ left: 120, top: 310 });
  expect(focus(f, { x: -1, y: 120 })).toEqual({ left: 0, top: f.h - f.height });
});

it("maps stable IDs to bounded XZ soil, independent of camera", () => {
  expect(beds).toHaveLength(24);
  expect(beds[12].z).toBeCloseTo(-4.08);
  expect(beds[23].z).toBeCloseTo(4.25);
  expect(ground({ x: 51, y: 64 })).toEqual({ x: 0, z: 0 });
  beds.forEach((p, id) => {
    expect(nearestBed(p)).toBe(id);
    expect(nearestBed({ ...p, x: p.x + 0.14 })).toBe(id);
    expect(nearestBed(ground(clearing.roots[id]))).toBe(id);
  });
  expect(nearestBed(ground({ x: 23, y: 69 }))).toBe(-1);
  for (const x of [NaN, Infinity, -10, 10])
    expect(nearestBed({ x, z: 0 })).toBe(-1);
  expect(nearestBed({ x: 0, z: 0 })).toBe(-1);
  expect(bounded({ pitch: -2, yaw: 9, zoom: 3 })).toEqual({
    pitch: 0.46,
    yaw: 0.86,
    zoom: 2,
  });
  expect(bounded({ pitch: 2, yaw: -3, zoom: 0 })).toEqual({
    pitch: 1.07,
    yaw: -0.86,
    zoom: 0.8,
  });
});

import {
  capacity,
  clearings,
  nextOpen,
  type GardenMap,
} from "@/features/garden/model";
it("uses 200 independent slots, blocks scenery and skips full clearings", () => {
  const map: GardenMap = { 0: initial };
  expect(capacity).toBe(200);
  expect(nextOpen(map, 0)).toBe(1);
  expect(nextOpen(map, 8)).toBe(0);
  expect(plant(initial, 18, "Rose", 1)).toBe(initial);
  expect(plant(initial, 1, "Rose", 99)).toBe(initial);
  expect(nearestBed(beds[23], 1)).toBe(-1);
  for (const area of clearings) {
    let local = map[area.id] ?? {};
    for (const slot of available(local, area.id)) {
      expect(nearestBed(beds[slot], area.id)).toBe(slot);
      local = plant(local, slot, "Rose", area.id);
      expect(plant(local, slot, "Tulip", area.id)).toBe(local);
    }
    expect(sceneFlowers(local, undefined, undefined, area.id)).toHaveLength(
      area.slots.length,
    );
    map[area.id] = local;
  }
  expect(nextOpen(map, 0)).toBeUndefined();
  expect(
    Object.values(map).flatMap((section) => Object.keys(section!)),
  ).toHaveLength(200);
  expect(map[0]?.[0]).toBe("Lavender");
  expect(map[1]?.[0]).toBe("Rose");
});
