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
    !spots[spot] ||
    garden[spot] ||
    !species.includes(flower)
  )
    return garden;
  return { ...garden, [spot]: flower };
}
export const reveal = "January 1, 2027 at midnight in Manila";
