"use client";

import { MAIN_BUTTON, MENU } from "@/lib/pages";
import { ButtonLink } from "./button";
import { Logo } from "./logo";
import { MenuButton } from "./menu-button";
import { MenuLink } from "./menu-link";
import { Office } from "./office";
import { useDialog } from "./use-dialog";

export function PhoneMenu({ open, onClose, here }: { open: boolean; onClose: () => void; here: string }) {
  const dialog = useDialog(open, onClose);
  return (
    <dialog {...dialog} aria-label="Menu" aria-modal="true" data-phone-menu data-phone-only>
      <div data-bar>
        <Logo onClick={onClose} />
        <MenuButton does="close" onClick={onClose} />
      </div>
      <nav aria-label="Menu">
        <ul data-phone-links>
          {MENU.map((link) => (
            <li key={link.href}>
              <MenuLink link={link} here={here} onClick={onClose} />
            </li>
          ))}
        </ul>
      </nav>
      <div data-phone-main>
        <ButtonLink href={MAIN_BUTTON.href} onClick={onClose}>
          {MAIN_BUTTON.label}
        </ButtonLink>
        <Office />
      </div>
    </dialog>
  );
}
