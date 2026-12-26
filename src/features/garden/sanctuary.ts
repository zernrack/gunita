export const presets = {
  skin: {
    Honey: "#d98959",
    Sand: "#ffca98",
    Umber: "#8a4834",
    Cocoa: "#63372d",
  },
  hair: {
    Crop: "Crop",
    Bob: "Bob",
    Bun: "Bun",
    Braids: "Braids",
    Curls: "Curls",
    Pigtails: "Pigtails",
  },
  shade: {
    Ink: "#29202b",
    Chestnut: "#673528",
    Silver: "#d4c9ba",
    Auburn: "#bc5033",
    Wheat: "#edb661",
    Plum: "#744277",
  },
  outfit: {
    Overalls: "Overalls",
    Tunic: "Tunic",
    Barong: "Barong",
    Sundress: "Sundress",
    Cardigan: "Cardigan",
    Sailor: "Sailor",
    Poncho: "Poncho",
  },
  fabric: {
    Guava: "#c63654",
    Jade: "#157768",
    Mango: "#f6a91d",
    Indigo: "#454398",
    Orchid: "#ac68da",
    Calamansi: "#87b637",
    Sky: "#53b9de",
    Coral: "#ff7152",
    Pearl: "#fff1d4",
  },
  accessory: {
    Salakot: "Salakot",
    Blossom: "Blossom",
    Ribbon: "Ribbon",
    Cap: "Cap",
    Sprout: "Sprout",
    Beret: "Beret",
    None: "None",
  },
  eyewear: {
    None: "None",
    Tortoise: "#67382b",
    Ebony: "#271d30",
    Gold: "#ffbf42",
  },
} as const;
export type Appearance = { visible: boolean } & {
  [K in keyof typeof presets]: keyof (typeof presets)[K];
};
export const defaultKeeper: Appearance = {
  visible: true,
  skin: "Honey",
  hair: "Bob",
  shade: "Ink",
  outfit: "Overalls",
  fabric: "Guava",
  accessory: "Salakot",
  eyewear: "None",
};
export const fields = Object.keys(presets) as (keyof typeof presets)[];
export function isAppearance(value: unknown): value is Appearance {
  if (
    !value ||
    typeof value !== "object" ||
    !("visible" in value) ||
    typeof value.visible !== "boolean"
  )
    return false;
  const data = value as Record<string, unknown>;
  return (
    Object.keys(data).length === fields.length + 1 &&
    fields.every(
      (k) => typeof data[k] === "string" && Object.hasOwn(presets[k], data[k]),
    )
  );
}
export type Visit = "house" | "keeper";
export type Sanctuary = {
  keeper: Appearance;
  visit?: Visit;
  lit: boolean;
  chime: number;
};
export const initialSanctuary: Sanctuary = {
  keeper: defaultKeeper,
  lit: true,
  chime: 0,
};
export const house = { x: -2.6, z: -9.15 };
export const keeperPath = { start: -1.35, end: 1.25, z: -5.65 };
// The local clock pauses with the scene. One wave per mount, interrupted by planting.
export function behavior(
  time: number,
  sincePlant: number,
  quiet: boolean,
  visiting: boolean,
  walkTime = time,
) {
  if (quiet || visiting) return "idle";
  if (sincePlant >= 0 && sincePlant < 1.65) return "celebrate";
  if (time < 2.2 && sincePlant === Infinity) return "welcome";
  return walkTime % 26 >= 18 ? "walk" : "idle";
}
export function pathOffset(time: number) {
  const phase = Math.max(0, (time % 26) - 18);
  return (
    ((keeperPath.end - keeperPath.start) *
      (1 - Math.cos((phase * Math.PI) / 4))) /
    2
  );
}
export function approach(
  progress: number,
  open: boolean,
  quiet: boolean,
  dt: number,
) {
  if (quiet) return open ? 1 : 0;
  return Math.min(1, Math.max(0, progress + ((open ? 1 : -1) * dt) / 0.55));
}
