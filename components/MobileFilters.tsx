"use client";

import { useRouter } from "next/navigation";
import { filtersHref, type Kind, type ListingFilters, type PriceKey, type SortKey } from "@/lib/listing-utils";

type Option<K> = { key: K; label: string; count: number };

// Phone filters: Type and Price side by side, then the count and a sort
// dropdown. Picking an option updates the list right away. It's also a plain
// GET form, so with JavaScript off a "Show listings" button submits it.
export default function MobileFilters({
  filters,
  kinds,
  prices,
  allKindsCount,
  anyPriceCount,
  resultCount,
}: {
  filters: ListingFilters;
  kinds: Option<Kind>[];
  prices: Option<PriceKey>[];
  allKindsCount: number;
  anyPriceCount: number;
  resultCount: number;
}) {
  const router = useRouter();
  const go = (change: Partial<ListingFilters>) => router.replace(filtersHref(filters, change), { scroll: false });

  return (
    <form action="/listings" method="get">
      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <span className="label">Type</span>
          <select
            name="kind"
            className="select mt-1.5"
            value={filters.kind ?? ""}
            onChange={(e) => go({ kind: (e.target.value || undefined) as Kind | undefined })}
          >
            <option value="">All ({allKindsCount})</option>
            {kinds.map((k) => (
              <option key={k.key} value={k.key}>
                {k.label} ({k.count})
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="label">Price</span>
          <select
            name="price"
            className="select mt-1.5"
            value={filters.price ?? ""}
            onChange={(e) => go({ price: (e.target.value || undefined) as PriceKey | undefined })}
          >
            <option value="">Any price ({anyPriceCount})</option>
            {prices.map((p) => (
              <option key={p.key} value={p.key}>
                {p.label} ({p.count})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-rule pt-4">
        <p className="font-bold" aria-live="polite">
          {resultCount} {resultCount === 1 ? "listing" : "listings"}
        </p>
        <label className="w-[190px]">
          <span className="sr-only">Sort</span>
          <select name="sort" className="select" value={filters.sort} onChange={(e) => go({ sort: e.target.value as SortKey })}>
            <option value="price-desc">Price: high to low</option>
            <option value="price-asc">Price: low to high</option>
          </select>
        </label>
      </div>

      <noscript>
        <button type="submit" className="btn btn-ink btn-sm mt-4">
          Show listings
        </button>
      </noscript>
    </form>
  );
}
