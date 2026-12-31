// Opening hours: how they're written, and whether they're open at a given minute.

import { timeText } from "@/lib/dates";

/** By day, Sunday is 0, in hours after midnight: 9.5 is 9:30 AM. Null is closed. Pilot Light keeps them the same way. */
export type WeekHours = Record<string, { open: number; close: number } | null>;

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONDAY_FIRST = [1, 2, 3, 4, 5, 6, 0];

const HOUR = 60;
const DAY = 24 * HOUR;
const WEEK = DAYS.length * DAY;

const clock = (minutes: number) => timeText(`${Math.floor((minutes % DAY) / HOUR)}:${String(minutes % HOUR).padStart(2, "0")}`);

/** From and to, in minutes since Sunday began. */
type Stretch = { from: number; to: number };

function stretchOn(hours: WeekHours, day: number): Stretch | null {
  const h = hours[day];
  return h && { from: day * DAY + Math.round(h.open * HOUR), to: day * DAY + Math.round(h.close * HOUR) };
}

/** The week from Monday on. Days in a row with the same hours stand together: ["Monday – Friday", "9 AM – 5 PM"]. */
export function weekRows(hours: WeekHours): [days: string, open: string][] {
  const rows: { first: number; last: number; open: string }[] = [];
  for (const day of MONDAY_FIRST) {
    const h = stretchOn(hours, day);
    const open = h ? `${clock(h.from)} – ${clock(h.to)}` : "Closed";
    const before = rows.at(-1);
    if (before?.open === open) before.last = day;
    else rows.push({ first: day, last: day, open });
  }
  return rows.map(({ first, last, open }) => [first === last ? DAYS[first] : `${DAYS[first]} – ${DAYS[last]}`, open]);
}

/** Open "until 5 PM", or closed and "opens Tuesday at 9 AM". `now` is in minutes since Sunday began. */
export function openNow(hours: WeekHours, now: number): { isOpen: boolean; next: string } {
  const all = DAYS.flatMap((_, day) => stretchOn(hours, day) ?? []);
  const current = all.find(({ from, to }) => now >= from && now < to);
  if (current) return { isOpen: true, next: `until ${clock(current.to)}` };

  const opens = now + Math.min(...all.map(({ from }) => (from - now + WEEK) % WEEK));
  const daysAway = Math.floor(opens / DAY) - Math.floor(now / DAY);
  const when = daysAway === 0 ? "" : daysAway === 1 ? "tomorrow " : `${DAYS[Math.floor(opens / DAY) % DAYS.length]} `;
  return { isOpen: false, next: `opens ${when}at ${clock(opens)}` };
}
