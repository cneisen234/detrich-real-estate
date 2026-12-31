import type { ReactNode } from "react";

// The space under a title is set here, and never on a page.

type Named = { children: ReactNode; intro?: ReactNode };

/** The page's own title, once a page. */
export const PageTitle = ({ children, intro }: Named) => (
  <div className="mb-8 last:mb-0">
    <h1>{children}</h1>
    {intro && <p className="lead mt-6">{intro}</p>}
  </div>
);

/** A part of the page. `side`: a button at the end of its line. */
export const Title = ({ children, intro, side }: Named & { side?: ReactNode }) => (
  <div className="mb-8 flex flex-wrap last:mb-0 items-end justify-between gap-5">
    <div>
      <h2>{children}</h2>
      {intro && <p className="lead mt-4">{intro}</p>}
    </div>
    {side}
  </div>
);

/** A part of the page that stands beside a larger one. */
export const SideTitle = ({ children }: { children: ReactNode }) => <h2 className="side-title mb-4">{children}</h2>;

/** Inside a part of the page. */
export const SmallTitle = ({ children }: { children: ReactNode }) => <h3 className="mb-2">{children}</h3>;
