import { useSyncExternalStore } from "react";
import { SECOND, minuteOfWeek } from "@/lib/dates";
import { business } from "@/lib/detrich-real-estate";
import { openNow } from "@/lib/hours";

const LOOK_AGAIN = 10 * SECOND;

const watchClock = (tell: () => void) => {
  const timer = setInterval(tell, LOOK_AGAIN);
  return () => clearInterval(timer);
};

/** Whether they're open right now. The browser looks at the clock, because the page may have been made hours ago: null until then. */
export function useOpen() {
  const now = useSyncExternalStore(
    watchClock,
    () => minuteOfWeek(new Date()),
    () => null,
  );
  return now === null ? null : openNow(business.hours, now);
}
