export type Photo = {
  src: string;
  /** What's in it, for whoever can't see it. */
  alt: string;
  /** What it's called under it in a gallery. */
  name?: string;
};
