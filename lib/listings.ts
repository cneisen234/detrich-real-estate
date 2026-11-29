// Detrich's active listings for the demo (server side: this file imports the data).
// Every listing in data/listings.json is copied from Water Wonderland MLS
// (Michael Thomson's public "My Active Listings", 2026-11-28): address, price,
// beds/baths, size, acres and their own public remarks. Photos are each
// listing's first 12 MLS photos (public/photos/listings/<slug>-NN.webp) with the
// MLS photo captions.
//
// REAL FEED: when this goes live, replace `allListings` with their MLS/IDX feed
// mapped to the `Listing` type. Nothing else needs to change.
//
// Browser components import from lib/listing-utils instead, so the data stays
// out of the page's JavaScript.

import data from "@/data/listings.json";
import { KINDS, type Listing, type ListingSummary } from "@/lib/listing-utils";

export * from "@/lib/listing-utils";

export const allListings = data as Listing[];

export function summarize(listing: Listing): ListingSummary {
  const summary: Partial<Listing> = { ...listing };
  delete summary.description;
  return summary as ListingSummary;
}

export function getListing(slug: string) {
  return allListings.find((l) => l.slug === slug);
}

export function featuredListings() {
  return allListings.filter((l) => l.featured);
}

// Listings whose remarks say they border or sit near state or federal land.
export function nearPublicLand() {
  return allListings.filter((l) => l.publicLand).map(summarize);
}

export function kindsInUse() {
  return KINDS.map((k) => ({
    ...k,
    listings: allListings.filter((l) => l.kind === k.key),
  })).filter((k) => k.listings.length > 0);
}
