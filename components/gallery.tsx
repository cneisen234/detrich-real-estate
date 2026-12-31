"use client";

import { useRef, useState, type SyntheticEvent } from "react";
import { flushSync } from "react-dom";
import type { Photo } from "@/lib/photo";
import { Bare } from "./button";
import { Mark } from "./mark";
import { Picture } from "./picture";
import { Zoom } from "./zoom";

/** A finger that moved less than this, in pixels, was a tap. */
const SWIPE = 45;

/** The full-size photo stands inside the gallery, but its keys and swipes aren't the gallery's. */
const isFull = (e: SyntheticEvent) => (e.target as Element).closest("dialog") !== null;

/**
 * One photo at a time, by its arrows, a swipe or its small picture: the MLS's names repeat too often to pick by. `label`
 * says what the photos are of, for screen readers.
 */
export function Gallery({ photos, label }: { photos: Photo[]; label: string }) {
  const [at, setAt] = useState(0);
  const finger = useRef<number | null>(null);
  const row = useRef<HTMLDivElement>(null);

  const go = (by: 1 | -1) => setAt((at + by + photos.length) % photos.length);
  /** A photo that's gone can't hold the keyboard, so the one that came takes it. */
  const goByKey = (by: 1 | -1) => {
    const onPhoto = row.current?.contains(document.activeElement);
    flushSync(() => go(by));
    if (onPhoto) row.current?.querySelector<HTMLElement>(":scope > :not([inert]) [data-zoom]")?.focus({ preventScroll: true });
  };

  return (
    <div
      data-gallery
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(e) => {
        if (isFull(e)) return;
        if (e.key === "ArrowLeft") goByKey(-1);
        if (e.key === "ArrowRight") goByKey(1);
      }}
    >
      <div data-photo-frame>
        <span data-mark>
          <Mark />
        </span>
        <div
          data-photo-window
          onTouchStart={(e) => {
            finger.current = isFull(e) ? null : e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const moved = finger.current === null ? 0 : e.changedTouches[0].clientX - finger.current;
            if (Math.abs(moved) > SWIPE) go(moved < 0 ? 1 : -1);
          }}
        >
          <div ref={row} data-photo-row style={{ transform: `translateX(-${at * 100}%)` }}>
            {photos.map((photo, i) => (
              <div key={photo.src} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${photos.length}`} inert={i !== at}>
                <Zoom photo={photo}>
                  <Picture {...photo} shape="wide" sizes="(min-width: 64rem) 42rem, 100vw" first={i === 0} />
                </Zoom>
              </div>
            ))}
          </div>
        </div>
        <Bare name="Previous photo" data-arrow="back" onClick={() => go(-1)} />
        <Bare name="Next photo" data-arrow="on" onClick={() => go(1)} />
      </div>
      <p aria-live="polite">
        {photos[at].name} <span>{at + 1} of {photos.length}</span>
      </p>
      <ul data-small-photos>
        {photos.map((photo, i) => (
          <li key={photo.src}>
            <Bare name={`Show photo ${i + 1}`} aria-pressed={i === at} onClick={() => setAt(i)}>
              <Picture src={photo.src} alt="" shape="card" sizes="(min-width: 64rem) 7rem, 16vw" />
            </Bare>
          </li>
        ))}
      </ul>
    </div>
  );
}
