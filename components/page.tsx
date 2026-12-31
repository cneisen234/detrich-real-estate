import type { ReactNode } from "react";

export const MAIN = "main";

/** What stands between the header and the footer, and where "Skip to content" goes. */
export function Page({ children }: { children: ReactNode }) {
  return (
    <main id={MAIN} tabIndex={-1}>
      {children}
    </main>
  );
}
