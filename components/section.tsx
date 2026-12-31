import type { ReactNode } from "react";

const TONES = { paper: undefined, stone: "band-stone", ink: "band-ink" };

/** A part of a page, across the whole screen. Every one has the same room above and below. */
export function Section({ tone = "paper", id, children }: { tone?: keyof typeof TONES; id?: string; children: ReactNode }) {
  return (
    <section id={id} className={TONES[tone]}>
      <div className="wrap py-16 md:py-20">{children}</div>
    </section>
  );
}
