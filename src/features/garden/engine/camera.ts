import type { Point } from "../model";

export function frame(width: number, height: number, zoom: number) {
  const scale = Math.max(1, Math.min(2, zoom));
  return {
    width,
    height,
    scale,
    w: Math.round(Math.max(850, width * 1.16) * scale),
    h: Math.round(height * scale),
    flower: Math.round(
      (height < 560
        ? 44
        : height <= 710
          ? 60
          : Math.max(66, Math.min(width * 0.07, 102))) * scale,
    ),
  };
}
export type Frame = ReturnType<typeof frame>;
export function focus(
  f: Frame,
  p: Point,
  at = { x: f.width / 2, y: f.height / 2 },
) {
  return {
    left: Math.max(0, Math.min(f.w - f.width, (p.x * f.w) / 100 - at.x)),
    top: Math.max(0, Math.min(f.h - f.height, (p.y * f.h) / 100 - at.y)),
  };
}
export function world(
  f: Frame,
  left: number,
  top: number,
  at = { x: f.width / 2, y: f.height / 2 },
) {
  return { x: ((at.x + left) * 100) / f.w, y: ((at.y + top) * 100) / f.h };
}

export function camera(
  el: HTMLDivElement,
  layer: HTMLDivElement,
  draw: (f: Frame) => void,
) {
  let f = frame(el.clientWidth, el.clientHeight, 1);
  function place(scale: number, point: Point, at?: Point) {
    f = frame(el.clientWidth, el.clientHeight, scale);
    layer.style.width = f.w + "px";
    layer.style.height = f.h + "px";
    layer.style.setProperty("--flower", f.flower + "px");
    el.dataset.zoom = String(f.scale);
    el.scrollTo(focus(f, point, at));
    draw(f);
  }
  function zoom(by: number, at?: Point) {
    place(f.scale * by, world(f, el.scrollLeft, el.scrollTop, at), at);
  }
  function center(index?: number) {
    if (index === undefined) place(1, { x: 50, y: 50 });
    else {
      const button = layer.querySelectorAll("button")[index];
      if (button)
        el.scrollTo(
          focus(f, {
            x: (button.offsetLeft * 100) / f.w,
            y: (button.offsetTop * 100) / f.h,
          }),
        );
    }
  }
  const points = new Map<number, Point>();
  let moved = false;
  function down(e: PointerEvent) {
    if (e.button !== 0) return;
    if (!points.size) moved = false;
    points.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (points.size > 1) moved = true;
  }
  function move(e: PointerEvent) {
    const old = points.get(e.pointerId);
    if (!old) return;
    if (!e.buttons) {
      points.delete(e.pointerId);
      return;
    }
    const dx = e.clientX - old.x,
      dy = e.clientY - old.y;
    if (!moved && Math.hypot(dx, dy) < 6) return;
    moved = true;
    if (el.hasPointerCapture(e.pointerId) === false)
      el.setPointerCapture(e.pointerId);
    const next = { x: e.clientX, y: e.clientY };
    points.set(e.pointerId, next);
    if (points.size === 1) el.scrollBy(-dx, -dy);
    else if (points.size === 2) {
      const other = Array.from(points.values()).find((p) => p !== next)!;
      const distance = (p: Point) =>
        Math.max(1, Math.hypot(p.x - other.x, p.y - other.y));
      const rect = el.getBoundingClientRect();
      zoom(distance(next) / distance(old), {
        x: (other.x + next.x) / 2 - rect.left,
        y: (other.y + next.y) / 2 - rect.top,
      });
    }
  }
  function end(e: PointerEvent) {
    points.delete(e.pointerId);
  }
  function click(e: MouseEvent) {
    if (moved && e.detail) e.stopPropagation();
  }
  function wheel(e: WheelEvent) {
    if (e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    const rect = el.getBoundingClientRect();
    zoom(Math.exp(-e.deltaY * 0.002), {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }
  const events = new AbortController();
  const signal = events.signal;
  el.addEventListener("pointerdown", down, { signal });
  window.addEventListener("blur", () => points.clear(), { signal });
  window.addEventListener("pointermove", move, { signal });
  window.addEventListener("pointerup", end, { signal });
  window.addEventListener("pointercancel", end, { signal });
  el.addEventListener("click", click, { capture: true, signal });
  el.addEventListener("wheel", wheel, { passive: false, signal });
  el.addEventListener("scroll", () => draw(f), { passive: true, signal });
  const observer = new ResizeObserver(() => zoom(1));
  observer.observe(el);
  center();
  return {
    zoom,
    center,
    refresh: () => draw(f),
    dispose() {
      events.abort();
      observer.disconnect();
    },
  };
}
