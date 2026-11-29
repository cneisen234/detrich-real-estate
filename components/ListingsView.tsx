import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import MobileFilters from "@/components/MobileFilters";
import { KINDS, PRICE_RANGES, applyFilters, filtersHref, inPriceRange, type ListingFilters, type ListingSummary } from "@/lib/listing-utils";

// The Listings page body: filters, sort, and the grid. It has no hooks, so the
// server renders it as the static fallback (all listings) and the browser
// renders it again with the filters from the URL.
// Phones get compact dropdowns (MobileFilters); larger screens get labeled chip
// rows where every filter is a plain link, so they work without JavaScript.
// Filters replace the URL rather than adding history, so Back leaves the page
// instead of undoing each filter.
export default function ListingsView({ listings, filters }: { listings: ListingSummary[]; filters: ListingFilters }) {
  const results = applyFilters(listings, filters);
  // Counts for each chip, given the other filter. Choices with nothing in them
  // are hidden rather than shown empty (unless they're the one chosen).
  const inPrice = listings.filter((l) => inPriceRange(l, filters.price));
  const inKind = listings.filter((l) => !filters.kind || l.kind === filters.kind);

  const kindChips = KINDS.map((k) => ({ ...k, count: inPrice.filter((l) => l.kind === k.key).length })).filter((k) => k.count > 0 || k.key === filters.kind);
  const priceChips = PRICE_RANGES.map((p) => ({ ...p, count: inKind.filter((l) => inPriceRange(l, p.key)).length })).filter(
    (p) => p.count > 0 || p.key === filters.price,
  );

  return (
    <>
      <div className="md:hidden">
        <MobileFilters
          filters={filters}
          kinds={kindChips.map(({ key, label, count }) => ({ key, label, count }))}
          prices={priceChips.map(({ key, label, count }) => ({ key, label, count }))}
          allKindsCount={inPrice.length}
          anyPriceCount={inKind.length}
          resultCount={results.length}
        />
      </div>

      <div className="hidden md:block">
        {/* Two separate choices, each labeled, with a hairline between them. */}
        <div className="divide-y divide-rule border-y border-rule">
          <div className="grid gap-3 py-5 md:grid-cols-[96px_1fr] md:items-center md:gap-6">
            <p className="label" id="filter-type">
              Type
            </p>
            <nav aria-labelledby="filter-type" className="flex flex-wrap gap-2.5">
              <Link href={filtersHref(filters, { kind: undefined })} scroll={false} replace className="chip" aria-current={!filters.kind || undefined}>
                All <span className="count">{inPrice.length}</span>
              </Link>
              {kindChips.map((k) => (
                <Link
                  key={k.key}
                  href={filtersHref(filters, { kind: k.key })}
                  scroll={false}
                  replace
                  className="chip"
                  aria-current={filters.kind === k.key || undefined}
                >
                  {k.label} <span className="count">{k.count}</span>
                </Link>
              ))}
            </nav>
          </div>
          <div className="grid gap-3 py-5 md:grid-cols-[96px_1fr] md:items-center md:gap-6">
            <p className="label" id="filter-price">
              Price
            </p>
            <nav aria-labelledby="filter-price" className="flex flex-wrap gap-2.5">
              <Link href={filtersHref(filters, { price: undefined })} scroll={false} replace className="chip" aria-current={!filters.price || undefined}>
                Any price
              </Link>
              {priceChips.map((p) => (
                <Link
                  key={p.key}
                  href={filtersHref(filters, { price: p.key })}
                  scroll={false}
                  replace
                  className="chip"
                  aria-current={filters.price === p.key || undefined}
                >
                  {p.label} <span className="count">{p.count}</span>
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="font-bold" aria-live="polite">
            {results.length} {results.length === 1 ? "listing" : "listings"}
          </p>
          <nav aria-label="Sort" className="flex items-center gap-2 text-[15px]">
            <span className="text-ink-2">Sort by price:</span>
            <Link
              href={filtersHref(filters, { sort: "price-desc" })}
              scroll={false}
              replace
              aria-current={filters.sort === "price-desc" || undefined}
              className={`font-bold underline-offset-4 ${filters.sort === "price-desc" ? "underline decoration-2" : "text-ink-2 hover:underline"}`}
            >
              High to low
            </Link>
            <span aria-hidden="true" className="text-rule">
              |
            </span>
            <Link
              href={filtersHref(filters, { sort: "price-asc" })}
              scroll={false}
              replace
              aria-current={filters.sort === "price-asc" || undefined}
              className={`font-bold underline-offset-4 ${filters.sort === "price-asc" ? "underline decoration-2" : "text-ink-2 hover:underline"}`}
            >
              Low to high
            </Link>
          </nav>
        </div>
      </div>

      {results.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((l) => (
            <ListingCard key={l.slug} listing={l} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px" />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-[16px] border-[1.5px] border-rule bg-paper p-8 text-center">
          <p className="display text-[28px]">Nothing matches those filters.</p>
          <Link href="/listings" scroll={false} replace className="btn btn-ink mt-5">
            Show all listings
          </Link>
        </div>
      )}
    </>
  );
}
