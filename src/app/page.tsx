import Link from "next/link";
import { ArrowRight, ChevronDown, Sprout, Mail, Sunrise } from "lucide-react";
import { Button } from "@/components/ui/button";
import styles from "./home.module.css";

function Explore() {
  return (
    <Button size="lg" asChild>
      <Link href="/preview/garden" prefetch={false}>
        <Sprout aria-hidden data-icon="inline-start" />
        Explore the garden
        <ArrowRight aria-hidden data-icon="inline-end" />
      </Link>
    </Button>
  );
}

export default function Home() {
  return (
    <main className="flex flex-col text-center">
      <section className={styles.dawn}>
        <div className={styles.wordmark} translate="no">
          Gunita
        </div>
        <h1>
          Let your words <br />
          <em>bloom.</em>
        </h1>
        <p>
          A memory garden where loved ones plant notes for you to open on New
          Year’s Day.
        </p>
        <Explore />
        <a
          href="#how"
          className="mt-2 inline-flex min-h-11 items-center gap-1 font-semibold underline-offset-4 hover:underline"
        >
          How it works <ChevronDown size={18} aria-hidden />
        </a>
      </section>
      <section
        id="how"
        className="mx-auto flex max-w-5xl flex-col items-center gap-9 px-6 py-16 sm:py-24"
      >
        <h2 className="text-4xl sm:text-5xl">How Gunita works</h2>
        <ol className="grid gap-8 sm:grid-cols-3">
          {(
            [
              [
                Sprout,
                "Share your garden",
                "Invite loved ones with a link. No one needs an account.",
              ],
              [
                Mail,
                "Plant a note",
                "Each guest picks a flower and leaves a sealed message, signed or anonymous.",
              ],
              [
                Sunrise,
                "Open the flowers",
                "Only you can read the notes, starting January 1, 2027 at midnight in Manila.",
              ],
            ] as const
          ).map(([Icon, title, copy]) => (
            <li key={title} className="flex flex-col items-center gap-3">
              <Icon aria-hidden className="text-petal" size={32} />
              <h3 className="text-2xl">{title}</h3>
              <p className="max-w-xs text-muted-foreground">{copy}</p>
            </li>
          ))}
        </ol>
        <Explore />
        <p className="text-sm text-muted-foreground">
          Preview only. Garden creation is coming later.
        </p>
      </section>
    </main>
  );
}
