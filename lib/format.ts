const number = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 2 });

/** "1 listing", "33 listings". */
export const count = (n: number, one: string) => `${number(n)} ${n === 1 ? one : `${one}s`}`;

/** Asking prices are whole dollars. */
export const dollars = (n: number) => `$${number(n)}`;
