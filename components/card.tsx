import type { ReactNode } from "react";
import Link from "next/link";
import type { Photo } from "@/lib/photo";
import { Picture } from "./picture";

/** A box around something to fill in. */
export const Card = ({ children }: { children: ReactNode }) => <div className="card p-5 md:p-7">{children}</div>;

/** A card that's one link. `wide`: its photo stands beside the words, not over them. */
export function CardLink({ href, photo, children, wide }: { href: string; photo: ReactNode; children: ReactNode; wide?: boolean }) {
  return (
    <Link href={href} className={`card card-link grid h-full ${wide ? "grid-cols-[7.5rem_1fr] sm:grid-cols-[11.25rem_1fr]" : "grid-rows-[auto_1fr]"}`}>
      {photo}
      <div className="flex flex-col p-5">{children}</div>
    </Link>
  );
}

/** Tiles to choose from: stacked on phones, where two beside each other would split their words. */
export const Tiles = ({ children }: { children: ReactNode }) => <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">{children}</ul>;

/** A photo that's one link, with its words on it. They say it all, so the photo is only decoration. */
export const PhotoTile = ({ href, photo, title, children }: { href: string; photo: Photo; title: string; children: ReactNode }) => (
  <Link href={href} className="card photo-tile block">
    <Picture src={photo.src} alt="" shape="tile" sizes="(min-width: 64rem) 17rem, (min-width: 40rem) 50vw, 100vw" />
    <span className="absolute inset-x-4 bottom-4">
      <span className="price block">{title}</span>
      {children}
    </span>
  </Link>
);
