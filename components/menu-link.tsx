import type { Link } from "@/lib/pages";
import { Anchor } from "./button";

/** A page in a menu, marked when it's the one in view, or when one of its own pages is. */
export function MenuLink({ link: { href, label }, here, onClick }: { link: Link; here: string; onClick?: () => void }) {
  return (
    <Anchor href={href} aria-current={here === href || here.startsWith(`${href}/`) ? "page" : undefined} onClick={onClick}>
      {label}
    </Anchor>
  );
}
