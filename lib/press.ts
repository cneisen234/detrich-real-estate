// A save's own number. Every try of the same save carries the same one, so one that arrives twice is never two. It reads
// as a uuid too, for the row the save makes.

const BYTES = 16;
const PRESS = new RegExp(`^[0-9a-f]{${BYTES * 2}}$`);

/** Not randomUUID: a phone testing over the house network doesn't have it. */
export const newPress = () => Array.from(crypto.getRandomValues(new Uint8Array(BYTES)), (b) => b.toString(16).padStart(2, "0")).join("");

export const isPress = (sent: unknown): sent is string => typeof sent === "string" && PRESS.test(sent);
