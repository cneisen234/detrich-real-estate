import type { Listing, ListingSummary } from "@/lib/listing";
import listings from "./listings.json";

/**
 * Where the listings come in: copied from Water Wonderland MLS, with each one's first 12 photos in
 * public/photos/listings. A live feed of theirs goes here, in the same shape, and no page changes.
 */
export const LISTINGS = listings as Listing[];

export function summaryOf(listing: Listing): ListingSummary {
  const summary: Partial<Listing> = { ...listing };
  delete summary.description;
  return summary as ListingSummary;
}

export function listingAt(slug: string): Listing {
  const listing = LISTINGS.find((l) => l.slug === slug);
  if (!listing) throw new Error(`There's no listing "${slug}"`);
  return listing;
}

/** How many there are of each, the most first: by town or by county. */
export function countBy(what: "city" | "county"): [name: string, many: number][] {
  const many = new Map<string, number>();
  for (const l of LISTINGS) many.set(l[what], (many.get(l[what]) ?? 0) + 1);
  return [...many].sort(([a, x], [b, y]) => y - x || a.localeCompare(b));
}
