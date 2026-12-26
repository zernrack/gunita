import { Container, Sprite, Texture, WebGLRenderer } from "pixi.js";
import { clearing, type PublicFlower } from "../model";
import type { Frame } from "./camera";

export type SceneUpdate = {
  flowers: PublicFlower[];
  quiet: boolean;
  highlight?: string;
  latest?: string;
};
export type Renderer = Awaited<ReturnType<typeof mount>>;
async function image(src: string) {
  const asset = new Image();
  asset.src = src;
  await asset.decode();
  return asset;
}
// Sample once at the scene's virtual resolution. Quantize in small steps
// so the dawn highlights survive without blurring the pixel silhouettes.
function pixelLandscape(source: HTMLImageElement) {
  const surface = document.createElement("canvas");
  surface.width = 336;
  surface.height = 200;
  const brush = surface.getContext("2d")!;
  brush.imageSmoothingQuality = "high";
  brush.drawImage(source, 0, 0, surface.width, surface.height);
  const pixels = brush.getImageData(0, 0, surface.width, surface.height);
  for (let i = 0; i < pixels.data.length; i += 4) {
    for (let channel = i; channel < i + 3; channel++) {
      pixels.data[channel] = Math.round(pixels.data[channel] / 16) * 16;
    }
  }
  brush.putImageData(pixels, 0, 0);
  return surface;
}
function glow(color: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const fill = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  fill.addColorStop(0, color);
  fill.addColorStop(1, color + "00");
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, 128, 128);
  return c;
}
export async function mount(
  host: HTMLElement,
  signal: AbortSignal,
  fail: () => void,
) {
  const [land, grass, ...images] = await Promise.all(
    [
      clearing.landscape,
      clearing.foreground,
      ...clearing.definitions.map((d) => d.src),
    ].map(image),
  );
  signal.throwIfAborted();
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: false, stencil: true });
  if (!context) throw new Error("WebGL2 unavailable");
  const renderer = new WebGLRenderer();
  const stage = new Container();
  const textures: Texture[] = [];
  let raf = 0;
  let disposed = false;
  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(raf);
    canvas.removeEventListener("webglcontextlost", fail);
    canvas.remove();
    stage.destroy({ children: true });
    for (const t of textures) t.destroy(true);
    renderer.destroy();
  }
  try {
    await renderer.init({
      canvas,
      context,
      width: host.clientWidth,
      height: host.clientHeight,
      autoDensity: true,
      resolution: Math.min(devicePixelRatio, 2),
    });
    signal.throwIfAborted();
    canvas.addEventListener("webglcontextlost", fail);
    function own(source: HTMLImageElement | HTMLCanvasElement, pixel = false) {
      const texture = Texture.from(source, true);
      if (pixel) texture.source.scaleMode = "nearest";
      textures.push(texture);
      return texture;
    }
    const petals = new Map(
      clearing.definitions.map((d, i) => [d.name, own(images[i], true)]),
    );
    const gold = own(glow("#fff09c")),
      shade = own(glow("#183617"));
    const backdrop = stage.addChild(
      new Sprite(own(pixelLandscape(land), true)),
    );
    const light = stage.addChild(new Sprite(gold));
    light.anchor.set(0.5);
    const shadows = stage.addChild(new Container());
    const bed = stage.addChild(new Container());
    const blade = own(grass, true);
    const edges = [0.18, 0.29, 0.45, 0.56, 0.69, 0.78];
    const fringe = edges.map(() => {
      const s = stage.addChild(new Sprite(blade));
      s.anchor.set(0.5, 1);
      return s;
    });
    const lights = Array.from({ length: clearing.effects.lights }, () => {
      const s = stage.addChild(new Sprite(Texture.WHITE));
      s.tint = 0xffef99;
      s.anchor.set(0.5);
      return s;
    });
    const plants = new Map<
      string,
      { flower: PublicFlower; s: Sprite; shadow: Sprite; start?: number }
    >();
    let f: Frame,
      left = 0,
      top = 0,
      visible = true,
      quiet = true,
      highlight: string | undefined;
    function schedule() {
      if (!raf && !disposed && visible && f) raf = requestAnimationFrame(paint);
    }
    function paint(now: number) {
      raf = 0;
      try {
        const t = quiet ? 0 : now * 0.001;
        backdrop.position.set(-left, -top);
        light.position.set(0.57 * f.w - left * 0.94, 0.26 * f.h - top * 0.95);
        light.alpha = 0.26 + 0.1 * Math.sin(t * 0.55);
        let blooming = false;

        for (const plant of plants.values()) {
          const { flower, s, shadow } = plant;
          const x = (flower.x * f.w) / 100 - left,
            y = (flower.y * f.h) / 100 - top;
          const active = highlight === flower.id;
          const width =
            f.flower * (0.91 + (flower.y - 49) * 0.006) * (active ? 1.09 : 1);
          s.position.set(x, y);
          shadow.position.set(x, y);
          shadow.width = width * 1.12;
          shadow.height = width * 0.31;
          shadow.alpha = 0.62;
          const phase = flower.x * 0.31;
          let scale = 1,
            tilt = 0;
          if (plant.start !== undefined) {
            const p = Math.max(0, Math.min(1, (now - plant.start) / 720));
            if (quiet || p >= 1) plant.start = undefined;
            else {
              blooming = true;
              scale =
                1 -
                0.88 * (1 - p) ** 3 +
                0.17 * Math.sin(p * Math.PI * 2) * (1 - p);
              tilt = -0.23 * (1 - p) ** 2;
            }
          }
          s.scale.set((width * scale) / 24);
          s.rotation =
            tilt + (quiet ? 0 : 0.033 * Math.round(Math.sin(t * 0.94 + phase)));
          s.alpha = flower.state === "ghost" ? 0.62 : 1;
        }
        const state = blooming ? "opening" : "resting";
        if (canvas.dataset.bloom !== state) canvas.dataset.bloom = state;
        fringe.forEach((s, i) => {
          const x = edges[i];
          s.position.set(x * f.w - left * 1.035, 0.96 * f.h - top);
          s.scale.set(f.h * (i % 2 ? 0.0049 : 0.0066));
          s.rotation = quiet ? 0 : 0.09 * Math.sin(t + i);
        });
        lights.forEach((s, i) => {
          const a = i * 3.7 + t * 0.55;
          s.position.set(
            (0.26 + i * 0.08) * f.w - left + 10 * Math.sin(a),
            (0.32 + ((i * 3) % 7) * 0.062) * f.h - top + 14 * Math.cos(a),
          );
          s.alpha = quiet ? 0 : 0.52 + 0.37 * Math.sin(a);
          s.width = s.height = 2 + (i % 3) * 2;
        });
        renderer.render(stage);
        if (!quiet) schedule();
      } catch {
        fail();
      }
    }
    host.append(canvas);
    return {
      view(frame: Frame, x: number, y: number) {
        if (!f || frame.width !== f.width || frame.height !== f.height)
          renderer.resize(
            frame.width,
            frame.height,
            Math.min(devicePixelRatio, 2),
          );
        f = frame;
        left = x;
        top = y;
        backdrop.width = f.w;
        backdrop.height = f.h;
        light.width = f.w * 0.84;
        light.height = f.h * 0.86;
        schedule();
      },
      update(data: SceneUpdate) {
        quiet = data.quiet;
        highlight = data.highlight;
        const ids = new Set(data.flowers.map((p) => p.id));
        for (const [key, p] of plants)
          if (!ids.has(key)) {
            p.s.destroy();
            p.shadow.destroy();
            plants.delete(key);
          }
        data.flowers.forEach((flower, index) => {
          let p = plants.get(flower.id);
          const bloom =
            flower.state === "sealed" &&
            data.latest === flower.id &&
            p?.flower.state === "ghost";
          if (!p) {
            const s = bed.addChild(new Sprite(petals.get(flower.species)));
            s.anchor.set(0.5, 30 / 32);
            const shadow = shadows.addChild(new Sprite(shade));
            shadow.anchor.set(0.5);
            p = { s, shadow, flower };
            plants.set(flower.id, p);
          }
          p.flower = flower;
          p.s.texture = petals.get(flower.species)!;
          bed.setChildIndex(p.s, index);
          if (bloom && !quiet) p.start = performance.now();
          if (quiet) p.start = undefined;
        });
        schedule();
      },
      visibility(value: boolean) {
        visible = value;
        if (!value) {
          cancelAnimationFrame(raf);
          raf = 0;
        } else schedule();
      },
      dispose,
    };
  } catch (error) {
    dispose();
    throw error;
  }
}
