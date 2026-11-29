"use client";

import Image from "next/image";
import { useState } from "react";

type Photo = { src: string; alt: string };

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 12 20" className="h-4 w-2.5" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === "left" ? "M10 2 L2 10 L10 18" : "M2 2 L10 10 L2 18"} />
    </svg>
  );
}

// A listing's photos: one large photo with previous/next (and the arrow keys),
// a counter, and a strip of thumbnails to jump to any photo.
export default function Gallery({ photos, label }: { photos: Photo[]; label: string }) {
  const [current, setCurrent] = useState(0);
  const go = (step: number) => setCurrent((n) => (n + step + photos.length) % photos.length);
  const photo = photos[current];

  return (
    <div
      role="region"
      aria-roledescription="gallery"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      <div className="relative aspect-[3/2] overflow-hidden rounded-[16px] border-[1.5px] border-rule bg-stone">
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          fill
          loading="eager"
          fetchPriority={current === 0 ? "high" : "auto"}
          sizes="(max-width: 1024px) 100vw, 680px"
          className="object-cover"
        />
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous photo"
          className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border-[1.6px] border-ink bg-paper/95 hover:bg-paper"
        >
          <Chevron dir="left" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next photo"
          className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border-[1.6px] border-ink bg-paper/95 hover:bg-paper"
        >
          <Chevron dir="right" />
        </button>
        <span className="rider absolute bottom-3 right-3" aria-live="polite">
          {current + 1} / {photos.length}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-6 gap-2">
        {photos.map((p, n) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setCurrent(n)}
            aria-label={`Show photo ${n + 1}`}
            aria-pressed={n === current}
            className={`relative aspect-[4/3] overflow-hidden rounded-[8px] border-2 transition-opacity ${
              n === current ? "border-ink" : "border-transparent opacity-75 hover:opacity-100"
            }`}
          >
            {/* Thumbnails sit right under the main photo, so they load eagerly too. */}
            <Image src={p.src} alt="" fill loading="eager" sizes="(max-width: 1024px) 16vw, 110px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
