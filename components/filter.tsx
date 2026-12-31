"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { filtersHref, type Filters } from "@/lib/filters";

export type FilterName = keyof Filters;
/** `many`: how many listings there'd be. */
export type FilterChoice = { key: string; label: string; many?: number };

type Shown = {
  name: FilterName;
  label: string;
  /** What it's called when nothing is chosen. */
  all?: FilterChoice;
  choices: FilterChoice[];
  filters: Filters;
};

const chose = (filters: Filters, name: FilterName, key: string) => filtersHref({ ...filters, [name]: key || undefined });

/** On phones: one dropdown for each filter. */
export function FilterDropdown({ name, label, all, choices, filters }: Shown) {
  const router = useRouter();
  return (
    <label>
      <span className="label">{label}</span>
      <select value={filters[name] ?? ""} onChange={(e) => router.replace(chose(filters, name, e.target.value), { scroll: false })}>
        {[...(all ? [all] : []), ...choices].map((c) => (
          <option key={c.key} value={c.key}>
            {c.many === undefined ? c.label : `${c.label} (${c.many})`}
          </option>
        ))}
      </select>
    </label>
  );
}

/** With more room: every choice in view, each a link. */
export function FilterChips({ name, label, all, choices, filters }: Shown) {
  return (
    <div className="grid gap-3 py-5 md:grid-cols-[4.5rem_1fr] md:items-baseline lg:grid-cols-1">
      <p className="label">{label}</p>
      <nav aria-label={label} className="flex flex-wrap gap-2.5">
        {[...(all ? [all] : []), ...choices].map((c) => (
          <FilterLink key={c.key} href={chose(filters, name, c.key)} chosen={(filters[name] ?? "") === c.key} className="chip">
            {c.label} {c.many !== undefined && <span>{c.many}</span>}
          </FilterLink>
        ))}
      </nav>
    </div>
  );
}

/** It takes the place of the page before it, so Back leaves the listings instead of undoing each choice. */
export const FilterLink = ({ href, chosen, className, children }: { href: string; chosen: boolean; className: string; children: ReactNode }) => (
  <Link href={href} scroll={false} replace className={className} aria-current={chosen || undefined}>
    {children}
  </Link>
);
