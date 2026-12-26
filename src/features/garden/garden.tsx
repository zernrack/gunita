"use client";
import Link from "next/link";
import { useRef, useState, useLayoutEffect, useSyncExternalStore } from "react";
import {
  ArrowLeft,
  LocateFixed,
  Pause,
  Play,
  Plus,
  List,
  RotateCcw,
  Sprout,
  LockKeyhole,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Compose } from "./compose";
import { Flower } from "./flower";
import {
  initial,
  meanings,
  plant,
  reveal,
  species,
  spots,
  type Species,
} from "./model";
import styles from "./garden.module.css";

const subscribe = () => () => {};
function useReady() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
type Panel = "choose" | "list" | "compose" | "sealed" | "reset";
export function Garden() {
  const ready = useReady();
  const camera = useRef<HTMLDivElement>(null);
  const drag = useRef<{ start: number; left: number; moved: boolean } | null>(
    null,
  );
  const action = useRef<HTMLButtonElement>(null);
  const [flowers, setFlowers] = useState(initial);
  const [selection, setSelection] = useState<Species>();
  const [position, setPosition] = useState<number>();
  const [panel, setPanel] = useState<Panel>();
  const [viewed, setViewed] = useState<Species>();
  const [paused, setPaused] = useState(false);
  const [notice, setNotice] = useState("");
  const [newSpot, setNewSpot] = useState<number>();
  const reduced = useReducedMotion();
  const count = Object.keys(flowers).length;
  const full = count === spots.length;
  const quiet = paused || reduced;

  function center(fraction = 0.5) {
    const el = camera.current;
    if (el) el.scrollLeft = el.scrollWidth * fraction - el.clientWidth / 2;
  }
  useLayoutEffect(() => {
    center();
  }, []);
  function inspect(index: number) {
    const existing = flowers[index];
    setNotice("");
    if (existing) {
      setViewed(existing);
      setPanel("sealed");
      return;
    }
    setPosition(index);
    center(spots[index][0] / 100);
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
    const next = plant(flowers, position, selection);
    cancel();
    if (next === flowers) {
      setNotice("That spot is taken. Choose another.");
      return;
    }
    setFlowers(next);
    setNewSpot(position);
    setNotice(`${selection} planted in preview. Note discarded.`);
    center(spots[position][0] / 100);
  }
  function spotLabel(index: number) {
    return `Spot ${index + 1} · ${flowers[index] ? flowers[index] + " · sealed" : "available"}`;
  }
  const hint = selection
    ? position === undefined
      ? `Choose a + spot for your ${selection}.`
      : `${selection} · Spot ${position + 1} · Preview`
    : notice ||
      (full
        ? "All spots filled. Reset to try again."
        : "Drag to explore or tap a flower.");
  return (
    <main
      className={styles.garden}
      data-paused={paused}
      aria-busy={!ready}
      inert={!ready}
    >
      <div className={styles.header}>
        <div className="flex items-center justify-between gap-2">
          <Button variant="secondary" size="icon" asChild>
            <Link href="/" aria-label="Back to Gunita">
              <ArrowLeft aria-hidden />
            </Link>
          </Button>
          <h1 className="flex flex-col text-center text-xl sm:text-3xl">
            Garden preview
            <span
              className="font-sans text-sm font-semibold tracking-normal"
              aria-live="polite"
            >
              {count} flowers · Sealed
            </span>
          </h1>
          <Button
            variant="secondary"
            size="icon"
            aria-label="Reset preview"
            title="Reset preview"
            onClick={() => setPanel("reset")}
          >
            <RotateCcw aria-hidden />
          </Button>
        </div>
        <p>Opens January 1, 2027 · Midnight in Manila</p>
      </div>
      <div
        ref={camera}
        className={styles.camera}
        role="region"
        aria-label="Garden clearing"
        tabIndex={0}
        onPointerDown={(e) => {
          drag.current = null;
          if (e.pointerType === "mouse" && e.button === 0)
            drag.current = {
              start: e.clientX,
              left: e.currentTarget.scrollLeft,
              moved: false,
            };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || !(e.buttons & 1)) return;
          const delta = e.clientX - d.start;
          if (Math.abs(delta) > 5 && !d.moved) {
            d.moved = true;
            e.currentTarget.setPointerCapture(e.pointerId);
          }
          if (d.moved) e.currentTarget.scrollLeft = d.left - delta;
        }}
        onPointerCancel={() => (drag.current = null)}
        onClickCapture={(e) => {
          if (e.detail && drag.current?.moved) e.stopPropagation();
          drag.current = null;
        }}
      >
        <div className={styles.world}>
          <div aria-hidden className={styles.light} />
          {spots.map(([x, y], index) => {
            const flower =
              flowers[index] ?? (index === position ? selection : undefined);
            return (
              <button
                key={index}
                className={styles.spot}
                style={{ left: x + "%", top: y + "%" }}
                data-selected={position === index && !!selection}
                aria-label={spotLabel(index)}
                onClick={() => inspect(index)}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible"))
                    center(x / 100);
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
                      <Flower flower={flower} />
                    </motion.span>
                  </span>
                ) : (
                  <span className={styles.plus}>
                    <Plus aria-hidden />
                  </span>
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
      </div>
      <div className={styles.tools}>
        <Button
          size="icon"
          variant="secondary"
          title="Recenter"
          aria-label="Recenter garden"
          onClick={() => center()}
        >
          <LocateFixed aria-hidden />
        </Button>
        <Button
          size="icon"
          className="motion-reduce:hidden"
          variant="secondary"
          title={paused ? "Resume motion" : "Pause motion"}
          aria-label={paused ? "Resume motion" : "Pause motion"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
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
            <List aria-hidden />
          </Button>
          <Button
            ref={action}
            onClick={() =>
              setPanel(
                full
                  ? "reset"
                  : selection && position !== undefined
                    ? "compose"
                    : "choose",
              )
            }
          >
            <Sprout aria-hidden data-icon="inline-start" />
            {full
              ? "Reset preview"
              : !selection
                ? "Plant a flower"
                : position === undefined
                  ? "Change flower"
                  : "Write a note"}
          </Button>
          {selection ? (
            <Button variant="secondary" onClick={cancel}>
              Cancel
            </Button>
          ) : null}
        </div>
        <small>Preview only · Nothing is sent or saved</small>
      </div>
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
                      setSelection(name);
                      setPanel(undefined);
                      setNotice("");
                    }}
                  >
                    <Flower flower={name} />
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
                {spots.map((_, i) => (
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
                  ? "This spot is taken. Choose a + spot instead. "
                  : ""}
                Only the garden owner can open notes on {reveal}.
              </DialogDescription>
              <div className="flex flex-col items-center gap-3">
                <Flower flower={viewed} />
                <span className="flex items-center gap-2 font-semibold">
                  <LockKeyhole aria-hidden size={18} />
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
                  setFlowers(initial);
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
