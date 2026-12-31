import { useEffect, useRef, type MouseEvent } from "react";

/**
 * The browser's own window over a page: the keyboard stays inside it, the page behind can't be reached, and closing it
 * gives the keyboard back to what opened it. Escape and a press beside it close it too.
 */
export function useDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || dialog.open === open) return;
    if (open) dialog.showModal();
    else dialog.close();
  }, [open]);

  // A phone turned sideways can hide the menu for the header's own links: a window nobody sees mustn't hold the page still.
  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (!ref.current?.getClientRects().length) ref.current?.close();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  return {
    ref,
    // The browser closes it too (Escape, a phone's back), and the page must know.
    onClose,
    onClick: (e: MouseEvent) => {
      if (e.target === ref.current) onClose();
    },
  };
}
