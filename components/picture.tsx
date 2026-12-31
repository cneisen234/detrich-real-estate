import Image from "next/image";
import type { Photo } from "@/lib/photo";

const SHAPES = { wide: "aspect-3/2", card: "aspect-4/3", tile: "aspect-2/1 sm:aspect-3/2 lg:aspect-3/4", full: "h-full" };

type Shown = Pick<Photo, "src" | "alt"> & {
  /** `full`: as tall as what's beside it. */
  shape: keyof typeof SHAPES;
  /** How wide it is on screen, so phones don't load the big one. */
  sizes: string;
  /** For the one people see first. */
  first?: boolean;
};

export function Picture({ src, alt, shape, sizes, first }: Shown) {
  return (
    <div data-picture className={SHAPES[shape]}>
      <Image src={src} alt={alt} fill sizes={sizes} loading={first ? "eager" : "lazy"} />
    </div>
  );
}
