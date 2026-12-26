export const home = { yaw: 0.23, pitch: 0.66, zoom: 1 };
export type View = typeof home;
const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(max, v));
export function bounded({ yaw, pitch, zoom }: View): View {
  return {
    yaw: clamp(yaw, -0.86, 0.86),
    pitch: clamp(pitch, 0.46, 1.07),
    zoom: clamp(zoom, 0.8, 2),
  };
}
export interface Controls {
  center: (index?: number) => void;
  zoom: (by: number) => void;
  turn?: (dx: number, dy: number) => void;
}
export function orbit(
  el: HTMLElement,
  draw: (view: View, index?: number) => void,
  tap: (x: number, y: number) => void,
) {
  let current = home,
    focus: number | undefined;
  function update(next: View) {
    current = bounded(next);
    el.dataset.zoom = String(current.zoom);
    el.dataset.yaw = String(current.yaw);
    draw(current, focus);
  }
  function turn(dx: number, dy: number) {
    update({
      ...current,
      yaw: current.yaw - dx * 0.005,
      pitch: current.pitch + dy * 0.004,
    });
  }
  function zoom(by: number) {
    update({ ...current, zoom: current.zoom * by });
  }
  function center(i?: number) {
    focus = i;
    update(i === undefined ? home : current);
  }
  const points = new Map<number, { x: number; y: number }>();
  let moved = false;
  const events = new AbortController(),
    { signal } = events;
  el.addEventListener(
    "pointerdown",
    (e) => {
      if (e.button !== 0) return;
      if (!points.size) moved = false;
      else moved = true;
      points.set(e.pointerId, { x: e.clientX, y: e.clientY });
      el.setPointerCapture(e.pointerId);
    },
    { signal },
  );
  el.addEventListener(
    "pointermove",
    (e) => {
      const p = points.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x,
        dy = e.clientY - p.y;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      moved = true;
      if (points.size === 1) turn(dx, dy);
      else if (points.size === 2) {
        const other = [...points.values()].find((v) => v !== p)!;
        const distance = (x: number, y: number) =>
          Math.max(1, Math.hypot(x - other.x, y - other.y));
        zoom(distance(e.clientX, e.clientY) / distance(p.x, p.y));
      }
      p.x = e.clientX;
      p.y = e.clientY;
    },
    { signal },
  );
  el.addEventListener(
    "pointerup",
    (e) => {
      const start = points.get(e.pointerId);
      points.delete(e.pointerId);
      if (
        !start ||
        moved ||
        Math.hypot(e.clientX - start.x, e.clientY - start.y) >= 6
      )
        return;
      const rect = el.getBoundingClientRect();
      tap(
        ((e.clientX - rect.left) * 2) / rect.width - 1,
        1 - ((e.clientY - rect.top) * 2) / rect.height,
      );
    },
    { signal },
  );
  el.addEventListener("lostpointercapture", (e) => points.delete(e.pointerId), {
    signal,
  });
  el.addEventListener("pointercancel", (e) => points.delete(e.pointerId), {
    signal,
  });
  window.addEventListener("blur", () => points.clear(), { signal });
  el.addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey || e.metaKey) return;
      moved = true;
      e.preventDefault();
      zoom(Math.exp(-e.deltaY * 0.002));
    },
    { passive: false, signal },
  );
  update(home);
  return { center, zoom, turn, dispose: () => events.abort() };
}
