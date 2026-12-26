import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type RefObject,
  type SetStateAction,
} from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { fields, presets, isAppearance, type Sanctuary } from "./sanctuary";
import { reveal } from "./model";
import styles from "./garden.module.css";
const labels = {
  skin: "Skin tone",
  hair: "Hairstyle",
  shade: "Hair color",
  outfit: "Outfit",
  fabric: "Clothing color",
  accessory: "Accessory",
  eyewear: "Glasses",
};
export function Porch({
  keeperName,
  rename,
  state,
  update,
  simple,
  restore,
}: {
  keeperName: string;
  rename: (name: string) => void;
  state: Sanctuary;
  update: Dispatch<SetStateAction<Sanctuary>>;
  simple: boolean;
  restore: RefObject<HTMLButtonElement | null>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [calendar, setCalendar] = useState(false);
  const { keeper, visit, lit, chime } = state;
  const nickname = keeperName.trim();
  const editing = visit === "keeper";
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    const trigger = restore.current;
    return () => {
      node.close();
      trigger?.focus({ preventScroll: true });
    };
  }, [restore]);
  useEffect(() => {
    dialog.current?.querySelector("h2")?.focus();
  }, [editing]);
  function change(patch: Partial<Sanctuary>) {
    update((prev) => ({ ...prev, ...patch }));
  }
  function leave() {
    change({ visit: undefined });
  }
  return (
    <dialog
      ref={dialog}
      className={styles.porch}
      aria-labelledby="porch-heading"
      onCancel={leave}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 tabIndex={-1} id="porch-heading" className="text-xl">
          {editing ? "Garden Keeper" : "Bahay kubo"}
        </h2>
        <Button variant="ghost" onClick={leave}>
          Back to garden
        </Button>
      </div>
      {editing ? (
        <>
          <label className="flex min-h-11 items-center gap-2">
            <input
              className="size-5"
              type="checkbox"
              checked={keeper.visible}
              onChange={(e) =>
                change({ keeper: { ...keeper, visible: e.target.checked } })
              }
            />
            Show Keeper · Decorative preview
          </label>
          <div className={styles.options}>
            <label className="block">
              Keeper name
              <Input
                type="text"
                placeholder="Optional"
                className="block h-11"
                autoComplete="off"
                spellCheck={false}
                maxLength={24}
                value={keeperName}
                onChange={(event) => rename(event.target.value)}
              />
            </label>
            {fields.map((k) => (
              <label key={k}>
                {labels[k]}
                <select
                  value={keeper[k]}
                  onChange={(e) => {
                    const next = { ...keeper, [k]: e.target.value };
                    if (isAppearance(next)) change({ keeper: next });
                  }}
                >
                  {Object.keys(presets[k]).map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <Button
            className="mt-3 w-full"
            onClick={() => change({ visit: "house" })}
          >
            Return to porch
          </Button>
        </>
      ) : (
        <>
          <div className={styles.notes}>
            <Button
              variant={calendar ? "outline" : "default"}
              aria-pressed={!calendar}
              onClick={() => setCalendar(false)}
            >
              Welcome note
            </Button>
            <Button
              variant={calendar ? "default" : "outline"}
              aria-pressed={calendar}
              onClick={() => setCalendar(true)}
            >
              Calendar
            </Button>
          </div>
          <p aria-live="polite" className="my-3">
            {calendar ? (
              <>
                The door stays sealed. Only the garden owner can open memories
                on {reveal}.
              </>
            ) : (
              <>
                <b>Fictional greeting</b> · Tuloy po! I saved you a sunny spot
                among the flowers. Stay a little while.
                {nickname && (
                  <span className="block wrap-anywhere">
                    — <bdi>{nickname}</bdi>
                  </span>
                )}
              </>
            )}
          </p>
          <div className={styles.notes}>
            <Button
              variant="outline"
              aria-pressed={lit}
              onClick={() => change({ lit: !lit })}
            >
              Lantern {lit ? "on" : "off"}
            </Button>
            <Button
              variant="outline"
              onClick={() => change({ chime: chime + 1 })}
            >
              Wind chime
            </Button>
          </div>
          <span role="status" className="block pt-3 text-center empty:hidden">
            {chime > 0 &&
              (chime % 2
                ? "A little breeze stirs the chime."
                : "The chime catches the light.")}
          </span>
          <Button
            className="mt-3 w-full"
            onClick={() => change({ visit: "keeper" })}
          >
            <span className="wrap-anywhere">
              Garden Keeper
              {nickname && (
                <>
                  {" "}
                  · <bdi>{nickname}</bdi>
                </>
              )}
            </span>
          </Button>
        </>
      )}
      <small className="mt-2 block text-center">
        {simple ? "Simple view · " : ""}Preview only · Nothing is saved
      </small>
    </dialog>
  );
}
