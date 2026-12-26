"use client";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import { PixelIcon } from "@/components/pixel-icon";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Porch } from "./porch";
import { initialSanctuary, type Visit } from "./sanctuary";
import { Compose } from "./compose";
import { PixelFlower } from "./flower";
import {
  initial,
  clearing,
  sceneFlowers,
  meanings,
  plant,
  reveal,
  species,
  clearings,
  capacity,
  available,
  nextOpen,
  type GardenMap,
  type Species,
} from "./model";
import { useGarden } from "./use-garden";
import styles from "./garden.module.css";

const motionQuery = "(prefers-reduced-motion: reduce)";
function watchMotion(callback: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
const subscribe = () => () => {};
function useReady() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
type Panel = "areas" | "choose" | "list" | "compose" | "sealed" | "reset";
export function Garden() {
  const [sanctuary, setSanctuary] = useState(initialSanctuary);
  function enter(visit: Visit) {
    if (!selection && !panel && !area)
      setSanctuary((prev) => ({ ...prev, visit }));
  }
  const ready = useReady();
  const [welcome, setWelcome] = useState("");
  const [keeperName, setKeeperName] = useState("");
  const entrance = useRef<HTMLButtonElement>(null);
  const action = useRef<HTMLButtonElement>(null);
  const [garden, setGarden] = useState<GardenMap>({ 0: initial });
  const [area, setArea] = useState(0);
  const current = clearings[area];
  const flowers = garden[area] ?? {};
  const [selection, setSelection] = useState<Species>();
  const [position, setPosition] = useState<number>();
  const [panel, setPanel] = useState<Panel>();
  const [inspected, setInspected] = useState<number>();
  const viewed = inspected === undefined ? undefined : flowers[inspected];
  const [paused, setPaused] = useState(false);
  const [notice, setNotice] = useState("");
  const [newSpot, setNewSpot] = useState<number>();
  const reduced = useSyncExternalStore(
    watchMotion,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );
  const count = Object.values(garden).reduce(
    (total, plot) => total + Object.keys(plot ?? {}).length,
    0,
  );
  const full = count === capacity;
  const localCount = Object.keys(flowers).length;
  const localFull = localCount === current.slots.length;
  const quiet = paused || !!reduced;
  const { canvas, viewport, layer, controls, mode, retry } = useGarden({
    area,
    sanctuary,
    enter,
    flowers: sceneFlowers(flowers, position, selection, area),
    quiet,
    planting: !!selection,
    pick(index) {
      if (index >= 0) inspect(index);
      else if (selection) {
        setPosition(undefined);
        setNotice("Choose a glowing ring on the grass.");
      } else setInspected(undefined);
    },
    highlight: inspected?.toString(),
    latest: newSpot?.toString(),
  });
  function center(i?: number) {
    controls.current?.center(i);
  }
  function visit(id: number) {
    setPanel(undefined);
    if (id === area) return;
    center();
    setArea(id);
    setInspected(undefined);
    setNewSpot(undefined);
    setPosition(undefined);
    setNotice("");
    if (!available(garden[id] ?? {}, id).length) setSelection(undefined);
  }
  function inspect(index: number) {
    if (!current.slots.includes(index)) return;
    const existing = flowers[index];
    setNotice("");
    if (existing) {
      setInspected(index);
      center(index);
      setPanel("sealed");
      return;
    }
    setInspected(undefined);
    setPosition(index);
    center(index);
    setPanel(selection ? undefined : "choose");
  }
  function cancel() {
    setPosition(undefined);
    setSelection(undefined);
    setNotice("");
    setPanel(undefined);
  }
  function confirm() {
    if (!selection || position === undefined) return;
    const next = plant(flowers, position, selection, area);
    cancel();
    if (next === flowers) {
      setNotice("That spot is taken. Choose another.");
      return;
    }
    setGarden({ ...garden, [area]: next });
    setNewSpot(position);
    setNotice(`${selection} planted in preview. Note discarded.`);
    center(position);
  }
  function spotLabel(index: number) {
    return `Spot ${index + 1} · ${flowers[index] ? flowers[index] + " · sealed" : "available"}`;
  }
  const hint = selection
    ? notice ||
      (position === undefined
        ? `Tap a ring for your ${selection}.`
        : `${selection} · Spot ${position + 1} · Preview`)
    : notice ||
      (full
        ? "All spots filled. Reset to try again."
        : localFull
          ? "This area is full."
          : localCount === 0
            ? "Plant the first flower here."
            : mode === "fallback"
              ? "Drag to explore or tap a flower."
              : "Drag to turn or tap a flower.");
  return (
    <main
      className={styles.garden}
      data-visiting={!!sanctuary.visit}
      data-paused={quiet}
      data-ghost={!!selection && position !== undefined}
      data-renderer={mode}
      aria-busy={!ready}
      inert={!ready}
    >
      <div className={styles.header}>
        <div className="flex items-center justify-between gap-2">
          <Button variant="secondary" size="icon" asChild>
            <Link href="/" aria-label="Back to Dearbloom">
              <PixelIcon name="back" aria-hidden />
            </Link>
          </Button>
          <h1 className="flex flex-col text-center text-xl sm:text-3xl">
            <button
              className={styles.area}
              aria-label={`Change garden area · ${current.name}`}
              aria-haspopup="dialog"
              onClick={() => setPanel("areas")}
            >
              {current.name} <span aria-hidden>▾</span>
            </button>
            <span
              className="font-sans text-sm font-semibold tracking-normal"
              aria-live="polite"
            >
              {count} flowers total · {localCount} here
            </span>
          </h1>
          <Button
            variant="secondary"
            size="icon"
            aria-label="Reset preview"
            title="Reset preview"
            onClick={() => setPanel("reset")}
          >
            <PixelIcon name="reset" aria-hidden />
          </Button>
        </div>
        <p>Opens January 1, 2027 · Midnight in Manila</p>
      </div>

      <div
        ref={viewport}
        className={styles.camera}
        role="region"
        aria-label="Garden clearing"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          const moves: Record<string, [number, number]> = {
            ArrowRight: [80, 0],
            ArrowLeft: [-80, 0],
            ArrowUp: [0, -80],
            ArrowDown: [0, 80],
          };
          if (moves[e.key]) {
            e.preventDefault();
            if (controls.current?.turn) controls.current.turn(...moves[e.key]);
            else e.currentTarget.scrollBy(...moves[e.key]);
          }
        }}
      >
        <div aria-hidden className={styles.canvas}>
          {canvas}
        </div>
        {mode === "fallback" ? (
          <div ref={layer} className={styles.world}>
            <div aria-hidden className={styles.light} />
            {current.slots.map((index) => {
              const { x, y } = clearing.roots[index];
              const flower =
                flowers[index] ?? (index === position ? selection : undefined);
              if (!flower && !selection) return null;
              return (
                <button
                  key={index}
                  data-index={index}
                  className={styles.spot}
                  style={{ left: x + "%", top: (y - 40) * 0.69 + 43 + "%" }}
                  data-selected={
                    (position === index && !!selection) || inspected === index
                  }
                  data-flower={!!flower}
                  data-ghost={!!flower && !flowers[index]}
                  aria-label={spotLabel(index)}
                  onClick={() => inspect(index)}
                  onFocus={(e) => {
                    if (e.currentTarget.matches(":focus-visible"))
                      center(index);
                  }}
                >
                  {flower ? (
                    <span
                      className={styles.stem}
                      key={flower + (flowers[index] ? "-planted" : "-draft")}
                    >
                      <motion.span
                        className={styles.bud}
                        initial={
                          newSpot === index && !quiet
                            ? { scale: 0.12, rotate: -14 }
                            : false
                        }
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{
                          duration: quiet ? 0 : 0.72,
                          ease: [0.22, 1.45, 0.36, 1],
                        }}
                      >
                        <PixelFlower flower={flower} />
                      </motion.span>
                    </span>
                  ) : (
                    <span className={styles.ring} />
                  )}
                </button>
              );
            })}
            <div aria-hidden className={styles.grass}>
              {[18, 29, 45, 56, 69, 78].map((x) => (
                <i key={x} style={{ left: x + "%" }} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
      <div className={styles.load} aria-live="polite">
        {mode === "loading" ? (
          "Lighting the garden…"
        ) : mode === "fallback" ? (
          <Button variant="secondary" onClick={retry}>
            Simple view · Retry
          </Button>
        ) : null}
      </div>
      <div className={styles.tools}>
        {mode === "three" && (
          <Button
            size="icon"
            variant="secondary"
            aria-label="Rotate garden"
            title="Rotate garden"
            onClick={() => {
              const yaw = Number(viewport.current?.dataset.yaw);
              controls.current?.turn?.(yaw >= 0.8 ? 340 : -85, 0);
            }}
          >
            ↻
          </Button>
        )}
        <Button
          size="icon"
          variant="secondary"
          title="Zoom in"
          aria-label="Zoom in"
          onClick={() => controls.current?.zoom(1.25)}
        >
          <PixelIcon name="plus" aria-hidden />
        </Button>
        <Button
          size="icon"
          variant="secondary"
          title="Zoom out"
          aria-label="Zoom out"
          onClick={() => controls.current?.zoom(0.8)}
        >
          <PixelIcon name="minus" aria-hidden />
        </Button>
        <Button
          size="icon"
          variant="secondary"
          title="Recenter"
          aria-label="Recenter garden"
          onClick={() => center()}
        >
          <PixelIcon name="center" aria-hidden />
        </Button>
        <Button
          size="icon"
          className="motion-reduce:hidden"
          variant="secondary"
          title={paused ? "Resume motion" : "Pause motion"}
          aria-label={paused ? "Resume motion" : "Pause motion"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? (
            <PixelIcon name="play" aria-hidden />
          ) : (
            <PixelIcon name="pause" aria-hidden />
          )}
        </Button>
      </div>
      <div className={styles.dock}>
        <p role="status">{hint}</p>
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            size="icon"
            variant="secondary"
            title="List spots"
            aria-label="List spots"
            onClick={() => setPanel("list")}
          >
            <PixelIcon name="list" aria-hidden />
          </Button>
          <Button
            ref={action}
            onClick={() => {
              if (localFull && !full) {
                const next = nextOpen(garden, area);
                if (next !== undefined) visit(next);
                return;
              }
              setPanel(
                full
                  ? "reset"
                  : selection && position !== undefined
                    ? "compose"
                    : "choose",
              );
            }}
          >
            <PixelIcon name="sprout" aria-hidden data-icon="inline-start" />
            {full
              ? "Reset preview"
              : localFull
                ? "Next area"
                : !selection
                  ? "Plant a flower"
                  : position === undefined
                    ? "Change flower"
                    : "Write a note"}
          </Button>
          {!selection && area === 0 && (
            <Button
              variant="secondary"
              size="icon"
              ref={entrance}
              aria-label="Visit bahay kubo"
              title="Visit bahay kubo"
              onClick={() => enter("house")}
            >
              <PixelIcon name="house" />
            </Button>
          )}
          {selection ? (
            <Button variant="secondary" onClick={cancel}>
              Cancel
            </Button>
          ) : null}
        </div>
        <small>Preview only · Nothing is sent or saved</small>
      </div>
      {sanctuary.visit && (
        <Porch
          welcome={welcome}
          applyWelcome={setWelcome}
          keeperName={keeperName}
          rename={setKeeperName}
          state={sanctuary}
          update={setSanctuary}
          restore={entrance}
          simple={mode === "fallback"}
        />
      )}
      <Dialog
        open={!!panel}
        onOpenChange={(open) => {
          if (!open) {
            setPanel(undefined);
            if (!selection) setPosition(undefined);
          }
        }}
      >
        <DialogContent
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            action.current?.focus({ preventScroll: true });
          }}
        >
          {panel === "areas" && (
            <>
              <DialogTitle>Choose a garden area</DialogTitle>
              <DialogDescription>
                {capacity - count} open spots · {capacity} total. Notes stay
                sealed.
              </DialogDescription>
              <div className="grid gap-2">
                {clearings.map(({ name, id }) => {
                  const free = available(garden[id] ?? {}, id).length;
                  return (
                    <Button
                      variant={id === area ? "secondary" : "outline"}
                      key={id}
                      aria-current={id === area ? "true" : undefined}
                      className="justify-between"
                      onClick={() => visit(id)}
                    >
                      {name}
                      <span>{free ? free + " open" : "Full"}</span>
                    </Button>
                  );
                })}
              </div>
            </>
          )}
          {panel === "choose" ? (
            <>
              <DialogTitle>Choose a flower</DialogTitle>
              <DialogDescription>
                Follow a feeling or pick your favorite.
              </DialogDescription>
              <div className={styles.choices}>
                {species.map((name) => (
                  <button
                    key={name}
                    onClick={() => {
                      setInspected(undefined);
                      setSelection(name);
                      setPanel(undefined);
                      setNotice("");
                    }}
                  >
                    <PixelFlower flower={name} />
                    <b>{name}</b>
                    <span>{meanings[name]}</span>
                  </button>
                ))}
              </div>
            </>
          ) : null}
          {panel === "list" ? (
            <>
              <DialogTitle>Garden spots</DialogTitle>
              <DialogDescription>
                Choose an open spot or inspect a sealed flower.
              </DialogDescription>
              <div className="grid gap-2">
                {current.slots.map((i) => (
                  <Button key={i} variant="outline" onClick={() => inspect(i)}>
                    {spotLabel(i)}
                  </Button>
                ))}
              </div>
            </>
          ) : null}
          {panel === "sealed" && viewed ? (
            <>
              <DialogTitle>{viewed}</DialogTitle>
              <DialogDescription>
                {selection
                  ? "This spot is taken. Choose an open ring instead. "
                  : ""}
                Only the garden owner can open notes on {reveal}.
              </DialogDescription>
              <div className="flex flex-col items-center gap-3">
                <PixelFlower flower={viewed} />
                <span className="flex items-center gap-2 font-semibold">
                  <PixelIcon name="lock" aria-hidden size={18} />
                  Message sealed
                </span>
              </div>
              <Button onClick={() => setPanel(undefined)}>
                Back to garden
              </Button>
            </>
          ) : null}
          {panel === "compose" && selection ? (
            <Compose flower={selection} confirm={confirm} />
          ) : null}
          {panel === "reset" ? (
            <>
              <DialogTitle>Reset preview?</DialogTitle>
              <DialogDescription>
                Return to the six sample flowers. This only changes the demo.
              </DialogDescription>
              <Button
                onClick={() => {
                  cancel();
                  center();
                  setInspected(undefined);
                  setArea(0);
                  setSanctuary(initialSanctuary);
                  setKeeperName("");
                  setWelcome("");
                  setGarden({ 0: initial });
                  setNewSpot(undefined);
                  setNotice("Preview reset to six sample flowers.");
                }}
              >
                Restore sample garden
              </Button>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </main>
  );
}
