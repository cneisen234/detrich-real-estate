// The filters on the Listings page. They're kept in its address: /listings?town=Mio&kind=land&price=100k-200k

import { PLACES } from "@/data/places";
import { KINDS, type Kind, type ListingSummary } from "@/lib/listing";

export const PRICE_RANGES = [
  { key: "under-100k", label: "Under $100k", min: 0, max: 100_000 },
  { key: "100k-200k", label: "$100k – $200k", min: 100_000, max: 200_000 },
  { key: "200k-400k", label: "$200k – $400k", min: 200_000, max: 400_000 },
  { key: "400k-plus", label: "$400k and up", min: 400_000, max: Infinity },
] as const;

export const SORTS = [
  { key: "high", label: "High to low" },
  { key: "low", label: "Low to high" },
] as const;

export type Filters = { town?: string; kind?: Kind; price?: (typeof PRICE_RANGES)[number]["key"]; sort?: (typeof SORTS)[number]["key"] };

const keyIn = <K extends string>(choices: readonly { key: K }[], asked: string | null) => choices.find((c) => c.key === asked)?.key;

export const readFilters = (get: (name: string) => string | null): Filters => ({
  town: PLACES.find((p) => p.name === get("town"))?.name,
  kind: keyIn(KINDS, get("kind")),
  price: keyIn(PRICE_RANGES, get("price")),
  sort: keyIn(SORTS, get("sort")),
});

export function filtersHref(filters: Filters): string {
  const chosen = Object.entries(filters).filter((entry): entry is [string, string] => Boolean(entry[1]));
  return chosen.length ? `/listings?${new URLSearchParams(chosen)}` : "/listings";
}

export function filtered(listings: ListingSummary[], { town, kind, price, sort }: Filters): ListingSummary[] {
  const range = PRICE_RANGES.find((p) => p.key === price);
  return listings
    .filter((l) => (!town || l.city === town) && (!kind || l.kind === kind) && (!range || (l.price >= range.min && l.price < range.max)))
    .sort((a, b) => (sort === "low" ? a.price - b.price : b.price - a.price));
}
