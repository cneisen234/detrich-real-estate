"use client";

import { useSyncExternalStore } from "react";
import { openStatus, type OpenStatus } from "@/lib/time";

// The page is prerendered, so the current time can only be read in the browser.
// The server snapshot is null: the prerendered HTML shows a neutral label, then
// the live status (in Mio's time zone) fills in after hydration and re-checks
// every minute.
function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
}
const currentMinute = () => Math.floor(Date.now() / 60_000);
const noMinuteOnServer = () => null;

function useOpenStatus(): OpenStatus | null {
  const minute = useSyncExternalStore(subscribe, currentMinute, noMinuteOnServer);
  return minute === null ? null : openStatus(new Date(minute * 60_000));
}

// The rider under the yard sign: "Open now" / "Closed now", short like a real
// sign rider. Today's hours are in the Find us block.
export function OpenRider() {
  const status = useOpenStatus();
  return (
    <span className="rider whitespace-nowrap" aria-live="polite">
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${status?.open ? "bg-[#6fbf73]" : "bg-paper/60"}`}
      />
      {status ? `${status.label} now` : "Office hours"}
    </span>
  );
}

// A plain line for the Find us block.
export function OpenLine() {
  const status = useOpenStatus();
  if (!status) return <p className="text-ink-2">Office hours</p>;
  return (
    <p className="flex flex-wrap items-center gap-x-2 font-bold">
      <span
        aria-hidden="true"
        className={`inline-block h-2.5 w-2.5 rounded-full ${status.open ? "bg-[#2f7d32]" : "bg-ink-2"}`}
      />
      {status.label}
      <span className="font-normal text-ink-2">· {status.detail}</span>
    </p>
  );
}
