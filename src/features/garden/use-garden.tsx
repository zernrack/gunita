import {
  Component,
  lazy,
  Suspense,
  useRef,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { camera } from "./engine/camera";
import type { Controls } from "./engine/orbit";
import type { SceneProps } from "./engine/scene";

class Boundary extends Component<{ children: ReactNode; fail: () => void }> {
  state = { broken: false };
  static getDerivedStateFromError() {
    return { broken: true };
  }
  componentDidCatch() {
    this.props.fail();
  }
  render() {
    return this.state.broken ? null : this.props.children;
  }
}
function supportsGL() {
  try {
    if (!window.WebGL2RenderingContext) return false;
    const probe = document
      .createElement("canvas")
      .getContext("webgl2", { powerPreference: "low-power" });
    probe?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!probe;
  } catch {
    return false;
  }
}
function load() {
  return lazy(() => import("./engine/scene"));
}
export function useGarden(
  data: Omit<SceneProps, "el" | "controls" | "ready" | "fail">,
) {
  const viewport = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const controls = useRef<Controls | null>(null);
  const [mode, setMode] = useState<"loading" | "three" | "fallback">("loading");
  const [el, setEl] = useState<HTMLDivElement>();
  const [Scene, setScene] = useState(load);
  const fail = useCallback(() => setMode("fallback"), []);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (!supportsGL()) {
        fail();
        return;
      }
      setEl(viewport.current!);
    });
    return () => {
      cancelAnimationFrame(frame);
      setEl(undefined);
    };
  }, [fail]);
  useEffect(() => {
    if (mode === "loading") {
      const timeout = setTimeout(fail, 12000);
      return () => clearTimeout(timeout);
    }
    if (mode !== "fallback") return;
    const controller = camera(viewport.current!, layer.current!);
    controls.current = controller;
    return () => {
      controller.dispose();
      controls.current = null;
    };
  }, [mode, fail]);
  const canvas =
    mode !== "fallback" && el ? (
      <Boundary fail={fail}>
        <Suspense fallback={null}>
          <Scene
            {...data}
            el={el}
            controls={controls}
            ready={() => setMode("three")}
            fail={fail}
          />
        </Suspense>
      </Boundary>
    ) : null;
  return {
    canvas,
    viewport,
    layer,
    controls,
    mode,
    retry() {
      if (!supportsGL()) return;
      setScene(() => load());
      setEl(viewport.current!);
      setMode("loading");
    },
  };
}
