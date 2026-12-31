"use client";

import { useOpen } from "./use-open";

/** Open or closed, and until when. Its line is there before the browser has looked at the clock, so nothing moves. */
export function OpenStatus() {
  const status = useOpen();
  return (
    <p data-open-status data-open={status?.isOpen}>
      {status && (
        <>
          <b>{status.isOpen ? "Open" : "Closed"}</b> · {status.next}
        </>
      )}
    </p>
  );
}

/** What hangs under their yard sign. */
export function OpenRider() {
  const status = useOpen();
  return (
    <span className="rider" data-open={status?.isOpen ?? false}>
      {status ? (status.isOpen ? "Open now" : "Closed now") : "Office hours"}
    </span>
  );
}

/** The windows and door of the house on their sign: lit while the office is open, dark when it's closed. */
export function OpenWindows() {
  const status = useOpen();
  return (
    status && (
      <g fill={status.isOpen ? "var(--paper)" : "var(--ink)"} stroke="var(--red)" strokeWidth={1.3}>
        <path d="M14 30h10v10h-10zM19 30v10M14 35h10" />
        <path d="M40 30h10v10h-10zM45 30v10M40 35h10" />
        <path d="M26 38h12v14h-12z" stroke="none" />
      </g>
    )
  );
}
