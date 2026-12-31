// Every page of the site, once. The header, the footer and the sitemap all read this list.

import { CALL } from "@/lib/links";

export type Link = { href: string; label: string };

type SitePage = Link & {
  /** In the sitemap, but not in the menus: the logo goes there. */
  hidden?: boolean;
};

export const PAGES: SitePage[] = [
  { href: "/", label: "Home", hidden: true },
  { href: "/listings", label: "Listings" },
  { href: "/buyers", label: "Buyers" },
  { href: "/sellers", label: "List with us" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Six links or fewer are all plain. Past six they go in categories: the skeleton's lib/menus.ts does that. */
export const MENU: Link[] = PAGES.filter((p) => !p.hidden);

/** The one main button beside the menu. */
export const MAIN_BUTTON: Link = { href: CALL, label: "Call the office" };
