import type { ReactNode } from "react";
import { HillBand } from "./hill-band";
import { PageTitle } from "./title";

type Shown = {
  /** Their hand-lettered line, over the title. */
  hand?: string;
  title: ReactNode;
  intro: ReactNode;
  /** The buttons under the words. */
  children?: ReactNode;
  /** What stands beside the words. */
  side: ReactNode;
};

/** How a page starts: its title, what's beside it, and the hill from their logo under both. */
export function Hero({ hand, title, intro, children, side }: Shown) {
  return (
    <>
      <section className="overflow-hidden">
        <div className="wrap grid items-center gap-10 pt-12 pb-10 md:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20 lg:pb-14">
          <div>
            {hand && <p className="hand mb-2">{hand}</p>}
            <PageTitle intro={intro}>{title}</PageTitle>
            {children}
          </div>
          {side}
        </div>
      </section>
      <HillBand />
    </>
  );
}
