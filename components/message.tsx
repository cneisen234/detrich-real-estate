"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** What just happened. It took the place of what someone was using, so they're taken to it. */
export function Message({ title, children }: { title: string; children: ReactNode }) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus();
  }, []);

  return (
    <div>
      <h3 ref={heading} tabIndex={-1} className="mb-2">
        {title}
      </h3>
      {children}
    </div>
  );
}
