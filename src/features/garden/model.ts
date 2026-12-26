export const meanings = {
  Rose: "Love and affection",
  Sunflower: "Hope and positivity",
  Tulip: "Appreciation and admiration",
  Sampaguita: "Sincerity and remembrance",
  Lavender: "Peace and comfort",
  Daisy: "Happiness and new beginnings",
};
export type Species = keyof typeof meanings;
export const species = Object.keys(meanings) as Species[];
export const spots = [
  [20, 52],
  [32, 46],
  [43, 53],
  [55, 46],
  [66, 53],
  [78, 47],
  [25, 70],
  [37, 64],
  [49, 73],
  [60, 64],
  [72, 72],
  [82, 62],
  // Append the house and river rows so existing keys keep their roots.
  [22, 35],
  [33, 35],
  [44, 35],
  [55, 35],
  [66, 35],
  [77, 35],
  [22, 84],
  [33, 84],
  [44, 84],
  [55, 84],
  [66, 84],
  [77, 84],
] as const;
export type Planting = Partial<Record<number, Species>>;
export const initial: Planting = {
  0: "Lavender",
  2: "Sunflower",
  4: "Sampaguita",
  7: "Rose",
  9: "Tulip",
  10: "Daisy",
};
export function plant(
  garden: Planting,
  spot: number,
  flower: Species,
): Planting {
  if (
    !Number.isInteger(spot) ||
    !available(garden).includes(spot) ||
    !species.includes(flower)
  )
    return garden;
  return { ...garden, [spot]: flower };
}
export const reveal = "January 1, 2027 at midnight in Manila";

// Normalized plan retained for stable keys and the illustrated fallback.
export type Point = { x: number; y: number };
export type PublicFlower = Ground & {
  id: string;
  species: Species;
  state: "sealed" | "ghost";
};
export function spritePath(name: Species) {
  return `/art/flowers/${name.toLowerCase()}.svg`;
}
export const clearing = {
  version: 3,
  theme: "enchanted",
  width: 100,
  height: 100,
  meadow: { left: 18, right: 84, top: 37, bottom: 92 },
  exclusions: [{ left: 18, right: 23, top: 69, bottom: 79 }],
  lights: 12,
  roots: spots.map(([x, y]) => ({ x, y: y + 5 })),
} as const;

export function inMeadow({ x, y }: Point) {
  const { left, right, top, bottom } = clearing.meadow;
  return (
    Number.isFinite(x) &&
    Number.isFinite(y) &&
    x >= left &&
    x <= right &&
    y >= top &&
    y <= bottom &&
    !clearing.exclusions.some(
      (r) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom,
    )
  );
}
export function available(garden: Planting) {
  return clearing.roots.flatMap((p, i) =>
    inMeadow(p) && !garden[i] ? [i] : [],
  );
}
export function atRoot(point: Point) {
  return clearing.roots.findIndex((p) => p.x === point.x && p.y === point.y);
}
export function sceneFlowers(
  garden: Planting,
  position?: number,
  selection?: Species,
): PublicFlower[] {
  const result: PublicFlower[] = [];
  clearing.roots.forEach(({ x, y }, i) => {
    const name = garden[i] ?? (i === position ? selection : undefined);
    if (name && species.includes(name))
      result.push({
        id: String(i),
        ...ground({ x, y }),
        species: name,
        state: garden[i] ? "sealed" : "ghost",
      });
  });
  return result.sort((a, b) => a.z - b.z || Number(a.id) - Number(b.id));
}

export type Ground = { x: number; z: number };
export function ground({ x, y }: Point): Ground {
  return { x: (x - 51) * 0.14, z: (y - 64) * 0.17 };
}
export const beds = clearing.roots.map(ground);
export function nearestBed({ x, z }: Ground) {
  if (!inMeadow({ x: x / 0.14 + 51, y: z / 0.17 + 64 })) return -1;
  let nearest = -1,
    distance = 1.25;
  beds.forEach((bed, i) => {
    const d = Math.hypot(bed.x - x, bed.z - z);
    if (d < distance) {
      nearest = i;
      distance = d;
    }
  });
  return nearest;
}
