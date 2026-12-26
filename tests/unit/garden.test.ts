import { it, expect } from "vitest";
import { spots, initial, plant, species } from "@/features/garden/model";

it("keeps fixed spots distinct and within the clearing", () => {
  expect(new Set(spots.map(String)).size).toBe(spots.length);
  for (const [x, y] of spots) {
    expect(x).toBeGreaterThanOrEqual(20);
    expect(x).toBeLessThanOrEqual(82);
    expect(y).toBeGreaterThanOrEqual(46);
    expect(y).toBeLessThanOrEqual(73);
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
