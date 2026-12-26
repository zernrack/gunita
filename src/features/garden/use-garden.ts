import { useRef, useState, useLayoutEffect } from "react";
import { camera } from "./engine/camera";
import type { Renderer, SceneUpdate } from "./engine/renderer";

export function useGarden(data: SceneUpdate) {
  const host = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const controls = useRef<ReturnType<typeof camera> | null>(null);
  const engine = useRef<Renderer | null>(null);
  const current = useRef(data);
  const [mode, setMode] = useState<"loading" | "pixi" | "fallback">("loading");
  const [attempt, setAttempt] = useState(0);
  useLayoutEffect(() => {
    current.current = data;
    engine.current?.update(data);
  }, [data]);
  useLayoutEffect(() => {
    const el = viewport.current!;
    const controller = camera(el, layer.current!, (f) =>
      engine.current?.view(f, el.scrollLeft, el.scrollTop),
    );
    controls.current = controller;
    return () => {
      controller.dispose();
      controls.current = null;
    };
  }, []);
  useLayoutEffect(() => {
    const target = host.current!;
    const abort = new AbortController();
    const { signal } = abort;
    let started = false,
      intersects = true;
    function visibility() {
      engine.current?.visibility(!document.hidden && intersects);
    }
    function stop() {
      abort.abort();
      sizes.disconnect();
      observer.disconnect();
      engine.current?.dispose();
      engine.current = null;
    }
    function fail() {
      if (signal.aborted) return;
      stop();
      setMode("fallback");
    }
    async function start() {
      if (
        started ||
        signal.aborted ||
        !target.clientWidth ||
        !target.clientHeight
      )
        return;
      started = true;
      try {
        const { mount } = await import("./engine/renderer");
        if (signal.aborted) return;
        const scene = await mount(target, signal, fail);
        if (signal.aborted) {
          scene.dispose();
          return;
        }
        engine.current = scene;
        scene.update(current.current);
        controls.current?.refresh();
        visibility();
        setMode("pixi");
      } catch {
        fail();
      }
    }
    const sizes = new ResizeObserver(start);
    const observer = new IntersectionObserver(([entry]) => {
      intersects = entry.isIntersecting;
      visibility();
    });
    document.addEventListener("visibilitychange", visibility, { signal });
    observer.observe(target);
    sizes.observe(target);
    return stop;
  }, [attempt]);
  return {
    host,
    viewport,
    layer,
    controls,
    mode,
    retry() {
      setMode("loading");
      setAttempt((n) => n + 1);
    },
  };
}
