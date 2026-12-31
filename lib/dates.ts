import { business } from "@/lib/detrich-real-estate";

export const SECOND = 1000;

/** A moment where the business is, piece by piece. */
const partsOf = (options: Intl.DateTimeFormatOptions, at: Date) =>
  Object.fromEntries(new Intl.DateTimeFormat("en-US", { ...options, timeZone: business.timeZone }).formatToParts(at).map((p) => [p.type, p.value]));

export const thisYear = () => partsOf({ year: "numeric" }, new Date()).year;

/** "9 AM" or "2:30 PM", from "14:30". Its two halves never part at the end of a line. */
export function timeText(time: string): string {
  const [hour, minute] = time.split(":").map(Number);
  return `${hour % 12 || 12}${minute ? `:${String(minute).padStart(2, "0")}` : ""}\u00a0${hour < 12 ? "AM" : "PM"}`;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Minutes since Sunday began, where the business is. */
export function minuteOfWeek(at: Date): number {
  const { weekday, hour, minute } = partsOf({ weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }, at);
  return (WEEKDAYS.indexOf(weekday) * 24 + Number(hour)) * 60 + Number(minute);
}
