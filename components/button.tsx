import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";

/** A link to a page of this site, a phone call, an email or another site. */
export function Anchor({ href, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  return href.startsWith("/") ? <Link href={href} {...rest} /> : <a href={href} {...rest} />;
}

/** Filled for the one main thing, or only outlined. */
type Look = { line?: boolean; small?: boolean };

const lookOf = ({ line, small }: Look) => `btn${line ? " btn-line" : ""}${small ? " btn-small" : ""}`;

type Pressed = Omit<ComponentProps<"button">, "aria-label" | "aria-disabled" | "disabled" | "className"> & {
  /** What a screen reader calls it, when its own words aren't enough. It holds those words too. */
  name?: string;
  /** Pressing it does nothing. The page says why beside it. */
  off?: boolean;
};

/** Pressed, with no look of its own. Still reachable by keyboard when it's off, so whoever can't see that hears it. */
export function Bare({ name, off, onClick, type = "button", ...rest }: Pressed & { className?: string }) {
  return <button type={type} aria-label={name} aria-disabled={off} onClick={off ? (e) => e.preventDefault() : onClick} {...rest} />;
}

export const Button = (props: Pressed) => <Bare className="btn" {...props} />;

type Leads = Look & { href: string; onClick?: () => void; children: ReactNode };

/** A page people go to by pressing a button, not by reading a link. */
export function ButtonLink({ href, onClick, children, ...look }: Leads) {
  return (
    <Anchor href={href} className={lookOf(look)} onClick={onClick}>
      {children}
    </Anchor>
  );
}

export const Buttons = ({ children }: { children: ReactNode }) => <div className="flex flex-wrap gap-3">{children}</div>;
