import { it, expect } from "vitest";
import {
  approach,
  behavior,
  defaultKeeper,
  fields,
  initialSanctuary,
  isAppearance,
  keeperPath,
  pathOffset,
  presets,
} from "@/features/garden/sanctuary";
import { available, beds, clearings, initial } from "@/features/garden/model";
it("accepts every named preset but excludes identity, private state and arbitrary properties", () => {
  for (const key of fields) {
    for (const value of Object.keys(presets[key]))
      expect(isAppearance({ ...defaultKeeper, [key]: value })).toBe(true);
    expect(isAppearance({ ...defaultKeeper, [key]: "constructor" })).toBe(
      false,
    );
  }
  for (const invalid of [
    null,
    { visible: 1 },
    { email: "x" },
    { message: "x" },
    { session: "x" },
    { owner: true },
  ])
    expect(
      isAppearance(invalid ? { ...defaultKeeper, ...invalid } : invalid),
    ).toBe(false);
  expect(Object.keys(JSON.parse(JSON.stringify(initialSanctuary)))).toEqual([
    "keeper",
    "lit",
    "chime",
  ]);
});
it("keeps the Keeper path clear of every planting row in all nine areas", () => {
  expect(clearings).toHaveLength(9);
  expect(clearings.flatMap(({ slots }) => slots)).toHaveLength(200);
  expect(
    clearings.flatMap(({ id }) => available(id ? {} : initial, id)),
  ).toHaveLength(194);
  for (const bed of beds) expect(bed.z - keeperPath.z).toBeGreaterThan(1.5);
  for (let t = 0; t <= 52; t += 0.25) {
    const x = keeperPath.start + pathOffset(t);
    expect(x).toBeGreaterThanOrEqual(keeperPath.start);
    expect(x).toBeLessThanOrEqual(keeperPath.end);
  }
  expect(pathOffset(26)).toBe(0);
});
it("waves once, walks after the idle interval and only celebrates a fresh confirmation", () => {
  expect(behavior(0, Infinity, false, false)).toBe("welcome");
  expect(behavior(19, Infinity, false, false)).toBe("walk");
  expect(behavior(26, Infinity, false, false)).toBe("idle");
  expect(behavior(19, 0.4, false, false)).toBe("celebrate");
  expect(behavior(30, 1.65, false, false)).toBe("idle");
  expect(behavior(30, 0.3, true, false)).toBe("idle");
  expect(behavior(30, 0.3, false, true)).toBe("idle");
});
it("clamps focus, reverses mid-flight and skips transitions under reduced motion", () => {
  const halfway = approach(0, true, false, 0.275);
  expect(halfway).toBe(0.5);
  expect(approach(halfway, false, false, 1)).toBe(0);
  expect(approach(0, true, true, 0)).toBe(1);
  expect(approach(1, false, true, 0)).toBe(0);
});
