import { blocks } from "./botany";
import { presets, type Appearance } from "../sanctuary";

type Box = ReturnType<typeof blocks>["box"];
// Local units. Limbs rotate around their own origin at shoulder or hip height.
export function character(a: Appearance) {
  const skin = presets.skin[a.skin],
    hair = presets.shade[a.shade],
    cloth = presets.fabric[a.fabric];
  const { box, parts } = blocks();
  const cream = "#fff0b2",
    ink = "#341c28",
    bib = a.outfit === "Overalls";
  box(cloth, 0, 0.53, 0, 0.5, 0.48, 0.36);
  box(bib ? cream : cloth, 0, 0.76, 0, 0.49, 0.22, 0.35);
  if (bib) box(cream, 0, 0.56, 0.2, 0.2, 0.11, 0.04);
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
    if (bib) box(cloth, d * 0.15, 0.753, 0.188, 0.08, 0.22, 0.034);
    if (bib) box("#ffd452", d * 0.15, 0.68, 0.21, 0.065, 0.06, 0.035);
  }
  box("#773137", 0, 0.97, 0.31, 0.105, 0.03, 0.03);
  for (const d of [-1, 1]) {
    box("#773137", 0.063 * d, 0.989, 0.31, 0.027, 0.035, 0.03);
    box(hair, 0.166 * d, 1.255, 0.312, 0.12, 0.032, 0.035, 0, 0, -0.09 * d);
    box(skin, 0.378 * d, 1.088, 0, 0.12, 0.15, 0.15);
    box("#ffbc49", 0.409 * d, 1.01, 0.069, 0.06, 0.064, 0.055);

    if (bib)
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
  if (bib) box(cloth, 0, 0.56, 0.23, 0.15, 0.066, 0.03);
  if (bib) box("#ffcd59", 0, 0.56, 0.25, 0.046, 0.046, 0.02, 0, 0, 0.78);
  if (a.hair === "Bob")
    for (const d of [-1, 1]) {
      box(hair, d * 0.329, 1.23, 0.32, 0.073, 0.25, 0.065);
      box(hair, d * 0.377, 0.865, 0.07, 0.155, 0.145, 0.34);
    }
  if (a.outfit === "Tunic") box(cloth, 0, 0.366, 0, 0.63, 0.17, 0.44);
  if (a.hair === "Bun")
    box(
      hair,
      0,
      a.accessory === "Salakot" ||
        a.accessory === "Cap" ||
        a.accessory === "Beret"
        ? 1.18
        : 1.63,
      -0.39,
      0.4,
      0.4,
      0.4,
    );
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
  if (a.accessory === "Blossom" || a.accessory === "Salakot") {
    box("#fff9de", 0.34, 1.49, 0.39, 0.28, 0.11, 0.1);
    box("#fff9de", 0.34, 1.49, 0.39, 0.11, 0.28, 0.1);
    box("#ff9932", 0.34, 1.49, 0.46, 0.11, 0.11, 0.07);
  }
  const arm = blocks(),
    leg = blocks();
  wardrobe(a, box, arm.box);
  styling(a, box);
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

function wardrobe(a: Appearance, box: Box, sleeve: Box) {
  const color = presets.fabric[a.fabric],
    ivory = "#fff6da",
    plum = "#592543",
    gold = "#ffcc58";
  const long = a.outfit === "Cardigan" || a.outfit === "Barong";
  sleeve(
    a.outfit === "Overalls" || a.outfit === "Sundress" ? ivory : color,
    0,
    long ? -0.12 : -0.08,
    0,
    0.18,
    long ? 0.32 : 0.21,
    0.26,
  );
  if (long) sleeve(ivory, 0, -0.236, 0, 0.19, 0.052, 0.27);
  switch (a.outfit) {
    case "Barong":
      // Raised collar and twin panels of embroidered diamonds
      box(ivory, 0, 0.8, 0.19, 0.29, 0.09, 0.06);
      box(color, 0, 0.33, 0, 0.57, 0.18, 0.41);
      for (let row = 0; row < 4; row++) {
        const y = 0.69 - row * 0.1;
        box(plum, 0, y, 0.205, 0.035, 0.036, 0.04);
        for (const d of [-1, 1])
          box(
            row % 2 ? gold : ivory,
            d * 0.129,
            y,
            0.205,
            0.062,
            0.062,
            0.025,
            0,
            0,
            0.78,
          );
      }
      break;
    case "Sundress":
      for (let i = 0; i < 3; i++)
        box(
          color,
          0,
          0.47 - 0.11 * i,
          0,
          0.57 + i * 0.09,
          0.125,
          0.42 + i * 0.06,
        );
      box(ivory, 0, 0.54, 0, 0.55, 0.068, 0.415);
      box(ivory, 0, 0.214, 0, 0.76, 0.055, 0.56);
      for (let i = -2; i <= 2; i++)
        box(gold, i * 0.137, 0.306, 0.278, 0.064, 0.064, 0.03, 0, 0, 0.78);
      break;
    case "Cardigan":
      box(ivory, 0, 0.63, 0.2, 0.27, 0.41, 0.045);
      for (const d of [-1, 1]) {
        box(color, d * 0.195, 0.558, 0.18, 0.16, 0.48, 0.123);
        box(plum, d * 0.195, 0.4, 0.246, 0.117, 0.058, 0.033);
      }
      box(color, 0, 0.363, 0.207, 0.46, 0.124, 0.066);
      for (let i = 0; i < 3; i++)
        box(gold, 0, 0.53 - i * 0.081, 0.247, 0.054, 0.054, 0.033);
      break;
    case "Sailor":
      box("#20365e", 0, 0.352, 0, 0.55, 0.19, 0.412);
      for (const d of [-1, 1])
        box(ivory, d * 0.13, 0.74, 0.22, 0.31, 0.103, 0.071, 0, 0, d * 0.51);
      box("#d12f45", 0, 0.59, 0.264, 0.097, 0.224, 0.066, 0, 0, -0.22);
      box("#ff6046", 0, 0.67, 0.27, 0.138, 0.094, 0.076);
      sleeve(ivory, 0, -0.15, 0, 0.19, 0.06, 0.28);
      break;
    case "Poncho":
      for (let i = 0; i < 4; i++)
        box(
          color,
          0,
          0.781 - 0.089 * i,
          0,
          0.61 + i * 0.09,
          0.095,
          0.44 + i * 0.055,
        );
      box(plum, 0, 0.455, 0, 0.894, 0.069, 0.62);
      for (let i = -4; i <= 4; i++) {
        box(
          i % 2 ? ivory : gold,
          i * 0.09,
          0.556,
          0.325,
          0.064,
          0.064,
          0.028,
          0,
          0,
          0.785,
        );
        box(ivory, i * 0.09, 0.397, 0, 0.05, 0.08, 0.58);
      }
      break;
    case "Tunic":
      box(plum, 0, 0.51, 0, 0.54, 0.084, 0.41);
      box(gold, 0, 0.51, 0.22, 0.1, 0.086, 0.05);
      break;
  }
}

function styling(a: Appearance, box: Box) {
  const hair = presets.shade[a.shade],
    cloth = presets.fabric[a.fabric];
  for (const d of [-1, 1]) {
    const x = d * 0.413;
    if (a.hair === "Braids" || a.hair === "Pigtails") {
      const braid = a.hair === "Braids";
      for (let i = 0; i < 4; i++) {
        box(
          hair,
          x + d * (braid ? 0.032 * (i % 2) : 0.09 + i * 0.037),
          1.27 - i * 0.132,
          0.015,
          braid ? 0.16 : 0.235 - i * 0.021,
          0.176,
          0.255,
          0,
          0,
          d * (i % 2 ? 0.23 : -0.23),
        );
      }
      box(
        cloth,
        braid ? x : x + d * 0.088,
        braid ? 0.806 : 1.347,
        0.03,
        0.18,
        0.089,
        0.28,
      );
    }
    if (a.hair === "Curls") {
      for (let i = 0; i < 4; i++)
        box(
          hair,
          x + 0.045 * Math.cos(i * 4),
          1.395 - 0.15 * i,
          0.12,
          0.227,
          0.222,
          0.37,
          0,
          0,
          i * 0.46,
        );
      box(hair, d * 0.232, 1.427, 0.297, 0.22, 0.23, 0.21, 0, 0, d * 0.46);
    }
    if (a.accessory === "Ribbon")
      box(
        cloth,
        0.254 + d * 0.135,
        1.516,
        0.395,
        0.226,
        0.211,
        0.105,
        0,
        0,
        d * 0.32,
      );
    if (a.accessory === "Sprout")
      box(
        d === 1 ? "#84c842" : "#32844b",
        d * 0.127,
        1.799,
        0,
        0.31,
        0.143,
        0.168,
        0,
        0,
        d * 0.57,
      );
    if (a.eyewear !== "None") {
      const rim = presets.eyewear[a.eyewear];
      for (const side of [-1, 1]) {
        box(rim, d * 0.167, 1.137 + side * 0.111, 0.367, 0.279, 0.031, 0.032);
        box(rim, d * 0.167 + side * 0.126, 1.137, 0.367, 0.031, 0.22, 0.032);
      }
      box(rim, d * 0.35, 1.175, 0.22, 0.041, 0.037, 0.327);
    }
  }
  if (a.eyewear !== "None")
    box(presets.eyewear[a.eyewear], 0, 1.147, 0.367, 0.1, 0.036, 0.036);
  if (a.accessory === "Ribbon")
    box("#ffdd65", 0.254, 1.516, 0.458, 0.119, 0.13, 0.096);
  if (a.accessory === "Sprout") box("#539638", 0, 1.66, 0, 0.066, 0.27, 0.062);
  if (a.accessory === "Cap") {
    box(cloth, 0, 1.564, 0, 0.89, 0.245, 0.752);
    box(cloth, 0, 1.72, 0, 0.66, 0.084, 0.55);
    box("#fff2ce", 0, 1.46, 0.492, 0.848, 0.064, 0.297);
    box("#fff2ce", 0, 1.59, 0.389, 0.14, 0.14, 0.05, 0, 0, 0.785);
  }
  if (a.accessory === "Beret") {
    box("#4a2733", 0, 1.49, 0, 0.867, 0.089, 0.73);
    box(cloth, -0.046, 1.626, 0, 1.015, 0.218, 0.805, 0, 0, 0.131);
    box(cloth, -0.035, 1.766, 0, 0.71, 0.087, 0.61, 0, 0, 0.131);
    box("#ffcc4c", 0.3, 1.63, 0.42, 0.129, 0.129, 0.041, 0, 0, 0.785);
  }
}
