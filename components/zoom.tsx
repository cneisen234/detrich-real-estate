"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import type { Photo } from "@/lib/photo";
import { Bare, Button } from "./button";
import { useDialog } from "./use-dialog";

/** Room for the largest. Each photo keeps its own shape. */
const FULL = { width: 1600, height: 1200 };

/** Press a photo to see all of it, as large as the screen. A press anywhere beside it closes it. */
export function Zoom({ photo: { src, alt }, children }: { photo: Photo; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const dialog = useDialog(open, close);
  return (
    <>
      <Bare name={`View larger: ${alt}`} data-zoom onClick={() => setOpen(true)}>
        {children}
      </Bare>
      <dialog {...dialog} data-full aria-label={alt} aria-modal="true">
        {open && (
          <>
            <Button onClick={close}>Close</Button>
            <Image src={src} alt={alt} {...FULL} sizes="100vw" loading="eager" />
          </>
        )}
      </dialog>
    </>
  );
}
