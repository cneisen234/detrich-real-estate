// Office hours and open/closed status, always in Mio's time zone (never the
// visitor's).
// DEMO: Detrich hasn't published office hours. These are placeholders for the
// demo (Chris, 2026-11-28: "It's a demo... doesn't matter"). Confirm before launch.

export const TIME_ZONE = "America/Detroit";

type Day = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = Sunday
type Hours = { open: number; close: number } | null; // minutes after midnight

const HOURS: Record<Day, Hours> = {
  0: null,
  1: { open: 9 * 60, close: 17 * 60 },
  2: { open: 9 * 60, close: 17 * 60 },
  3: { open: 9 * 60, close: 17 * 60 },
  4: { open: 9 * 60, close: 17 * 60 },
  5: { open: 9 * 60, close: 17 * 60 },
  6: { open: 10 * 60, close: 14 * 60 },
};

export const hoursList = [
  { days: "Monday – Friday", time: "9:00 – 5:00" }, // DEMO
  { days: "Saturday", time: "10:00 – 2:00" }, // DEMO
  { days: "Sunday", time: "Closed" }, // DEMO
];

const DAY_INDEX: Record<string, Day> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

function mioClock(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return { day: DAY_INDEX[get("weekday")], minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

function clock(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, "0")}`;
}

function nextOpening(day: Day): { day: Day; offset: number; hours: { open: number; close: number } } {
  for (let offset = 1; offset <= 7; offset++) {
    const d = ((day + offset) % 7) as Day;
    const h = HOURS[d];
    if (h) return { day: d, offset, hours: h };
  }
  throw new Error("No open days configured");
}

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export type OpenStatus = { open: boolean; label: string; detail: string };

export function openStatus(date: Date): OpenStatus {
  const { day, minutes } = mioClock(date);
  const today = HOURS[day];
  if (today && minutes >= today.open && minutes < today.close) {
    return { open: true, label: "Open", detail: `Until ${clock(today.close)} today` };
  }
  if (today && minutes < today.open) {
    return { open: false, label: "Closed", detail: `Opens at ${clock(today.open)}` };
  }
  const next = nextOpening(day);
  const when = next.offset === 1 ? "tomorrow" : DAY_NAMES[next.day];
  return { open: false, label: "Closed", detail: `Opens ${when} at ${clock(next.hours.open)}` };
}
