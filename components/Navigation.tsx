"use client";

// Site header: their logo, five plain links (Kindling navigation rule) and the
// main action, "Call the office", which isn't part of the menu. On phones the
// links move into a full-screen menu that locks the page and closes on Escape.

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { detrich, navLinks } from "@/lib/detrich";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const close = () => setOpen(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    if (open) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-rule bg-paper">
        <div className="wrap flex h-[76px] items-center justify-between gap-6">
          <Link href="/" onClick={close} aria-label={`${detrich.name}, home`} className="shrink-0">
            <Image src="/brand/detrich-logo.png" alt={detrich.name} width={176} height={194} loading="eager" className="h-[60px] w-auto" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`text-[15px] font-bold underline-offset-[7px] hover:underline ${isActive(l.href) ? "underline decoration-2" : ""}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            {/* Stays visible on phones: tap-to-call is the main action there. */}
            <a href={detrich.phoneHref} className="btn btn-ink btn-sm">
              Call the office
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="phone-menu"
              className={`flex h-11 w-11 items-center justify-center rounded-[10px] border-[1.6px] border-ink transition-colors lg:hidden ${open ? "bg-ink" : "bg-paper"}`}
            >
              <span className="relative block h-3.5 w-5">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="absolute left-0 block h-[2px] w-full rounded-full transition-all duration-200"
                    style={{
                      top: i * 6,
                      background: open ? "var(--paper)" : "var(--ink)",
                      opacity: open && i === 1 ? 0 : 1,
                      transform: open ? (i === 0 ? "translateY(6px) rotate(45deg)" : i === 2 ? "translateY(-6px) rotate(-45deg)" : "none") : "none",
                    }}
                  />
                ))}
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="phone-menu"
        className={`fixed inset-0 z-40 overflow-y-auto bg-paper transition-opacity duration-300 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="flex min-h-full flex-col px-6 pb-10 pt-[100px]">
          <nav aria-label="Main" className="flex-1">
            <ul className="space-y-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={close}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`display block py-2 text-[38px] ${isActive(l.href) ? "text-red" : ""}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a href={detrich.phoneHref} onClick={close} className="btn btn-ink mt-8">
              Call the office
            </a>
          </nav>
          <div className="mt-10 border-t border-rule pt-5 text-ink-2">
            <p>{detrich.street}</p>
            <p>
              {detrich.city}, {detrich.state} {detrich.zip}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
