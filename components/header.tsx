"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { MAIN_BUTTON, MENU } from "@/lib/pages";
import { ButtonLink } from "./button";
import { Logo } from "./logo";
import { MenuButton } from "./menu-button";
import { MenuLink } from "./menu-link";
import { MAIN } from "./page";
import { PhoneMenu } from "./phone-menu";

export function Header() {
  const here = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header data-header>
      <a href={`#${MAIN}`} data-skip>
        Skip to content
      </a>
      <div data-bar>
        <Logo />
        <nav aria-label="Main" data-wide-only>
          <ul data-menu>
            {MENU.map((link) => (
              <li key={link.href}>
                <MenuLink link={link} here={here} />
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          {/* On phones too: a call is the main thing there. */}
          <ButtonLink small href={MAIN_BUTTON.href}>
            {MAIN_BUTTON.label}
          </ButtonLink>
          <div data-phone-only>
            <MenuButton does="open" onClick={() => setOpen(true)} />
          </div>
        </div>
      </div>
      <PhoneMenu open={open} onClose={() => setOpen(false)} here={here} />
    </header>
  );
}
