/** Three lines that turn into an X: the header's opens the phone menu, and the same one in the menu closes it. */
export function MenuButton({ does, onClick }: { does: "open" | "close"; onClick: () => void }) {
  return (
    <button type="button" aria-label={does === "open" ? "Open menu" : "Close menu"} aria-haspopup={does === "open" ? "dialog" : undefined} data-menu-button={does} onClick={onClick}>
      <span aria-hidden="true" />
    </button>
  );
}
