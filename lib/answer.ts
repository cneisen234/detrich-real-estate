/** What's wrong, by the name of its box. */
export type Problems = Record<string, string>;

type Why = {
  /** False when nobody knows whether it was done. Sent again, it's the same save. */
  answered?: boolean;
  problems?: Problems;
  /** The site changed since the page was opened, so only opening it again helps. */
  outOfDate?: boolean;
};

/** What a save answers. Whether it worked is its own field, never read out of the words. */
export type Answer<T> =
  | { ok: true; data: T }
  | ({ ok: false; refusal: string } & Why);

/** Something we expect to refuse, in words for the person who asked. */
export class Refusal extends Error {
  constructor(
    refusal: string,
    readonly why: Why = {},
  ) {
    super(refusal);
  }
}
