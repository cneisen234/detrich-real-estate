import { SECOND } from "@/lib/dates";

/** The most letters each kind of box takes, in the browser and on the server. */
export const LETTERS = { text: 100, email: 254, phone: 30, long: 5000 };

/** The largest save the server reads, in letters. */
export const SAVE_LETTERS = 100_000;

/** The longest we wait for an answer. */
export const WAIT = { save: 30 * SECOND, email: 15 * SECOND, google: 5 * SECOND };
