// Listing types and pure helpers (formatting, photos, filters). No data import
// here, so browser components can use these without shipping every listing in
// their JavaScript; the data itself lives in lib/listings.ts.

// Kinds, in the order the site shows them. Only kinds with listings appear.
export const KINDS = [
  { key: "home", label: "Homes", one: "Home" },
  { key: "land", label: "Land", one: "Land" },
  { key: "waterfront", label: "Waterfront", one: "Waterfront" },
  { key: "commercial", label: "Commercial", one: "Commercial" },
] as const;

export type Kind = (typeof KINDS)[number]["key"];

export type Listing = {
  mls: string;
  slug: string;
  street: string;
  city: string;
  zip: string;
  county: string;
  price: number;
  kind: Kind;
  beds?: number;
  fullBaths?: number;
  halfBaths?: number;
  sqft?: number;
  acres?: number;
  yearBuilt?: number;
  water?: string;
  featured?: boolean;
  // For parcels without a street number: what to put on the map, shown as an
  // approximate area rather than a pin on the property.
  mapQuery?: string;
  approxLocation?: boolean;
  // State or federal land next to or near the property, in the listing's own
  // words (taken from its MLS remarks). Only set where the remarks say so.
  publicLand?: string;
  description: string;
  // MLS photo captions, one per photo; "" where the MLS gave none.
  captions: string[];
};

// A listing without its long description: what cards and the listings browser
// need, so the page doesn't ship every description.
export type ListingSummary = Omit<Listing, "description">;

// ---- Formatting

export function formatPrice(price: number) {
  return `$${price.toLocaleString("en-US")}`;
}

function formatAcres(acres: number) {
  return `${acres.toLocaleString("en-US", { maximumFractionDigits: 2 })} ${acres === 1 ? "acre" : "acres"}`;
}

function formatBaths(full = 0, half = 0) {
  const n = full + half * 0.5;
  return `${n % 1 ? n.toFixed(1) : n} ${n === 1 ? "bath" : "baths"}`;
}

// The short facts line on a card: "3 beds · 2 baths · 1,584 sq ft · 2.22 acres".
export function factsLine(l: ListingSummary) {
  const parts: string[] = [];
  if (l.beds) parts.push(`${l.beds} ${l.beds === 1 ? "bed" : "beds"}`);
  if (l.fullBaths) parts.push(formatBaths(l.fullBaths, l.halfBaths));
  if (l.sqft && l.kind !== "commercial") parts.push(`${l.sqft.toLocaleString("en-US")} sq ft`);
  if (l.acres) parts.push(formatAcres(l.acres));
  return parts.join(" · ");
}

export const PHOTO_COUNT = 12; // each listing's first 12 MLS photos

export function photos(l: ListingSummary) {
  return Array.from({ length: PHOTO_COUNT }, (_, i) => ({ src: photoSrc(l, i), alt: photoAlt(l, i) }));
}

export function mapEmbedFor(l: ListingSummary) {
  const q = l.mapQuery ?? `${l.street}, ${l.city}, MI ${l.zip}`;
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
}

export function photoSrc(l: ListingSummary, index: number) {
  return `/photos/listings/${l.slug}-${String(index + 1).padStart(2, "0")}.webp`;
}

// Alt text from the MLS caption where there is one, never guessing what's in the photo.
export function photoAlt(l: ListingSummary, index: number) {
  const caption = l.captions[index];
  return caption ? `${caption}, ${l.street}, ${l.city}` : `Photo ${index + 1} of ${l.street}, ${l.city}`;
}

// ---- Filters for the Listings page (kept in the URL: ?kind=land&price=100k-200k&sort=price-asc)

export const PRICE_RANGES = [
  { key: "under-100k", label: "Under $100k", min: 0, max: 100_000 },
  { key: "100k-200k", label: "$100k – $200k", min: 100_000, max: 200_000 },
  { key: "200k-400k", label: "$200k – $400k", min: 200_000, max: 400_000 },
  { key: "400k-plus", label: "$400k and up", min: 400_000, max: Infinity },
] as const;

export type PriceKey = (typeof PRICE_RANGES)[number]["key"];
export type SortKey = "price-desc" | "price-asc";
export type ListingFilters = { kind?: Kind; price?: PriceKey; sort: SortKey };

export const DEFAULT_FILTERS: ListingFilters = { sort: "price-desc" };

export function parseFilters(get: (name: string) => string | null): ListingFilters {
  return {
    kind: KINDS.find((k) => k.key === get("kind"))?.key,
    price: PRICE_RANGES.find((p) => p.key === get("price"))?.key,
    sort: get("sort") === "price-asc" ? "price-asc" : "price-desc",
  };
}

export function inPriceRange(l: ListingSummary, price?: PriceKey) {
  const range = PRICE_RANGES.find((p) => p.key === price);
  return !range || (l.price >= range.min && l.price < range.max);
}

export function applyFilters<T extends ListingSummary>(list: T[], f: ListingFilters): T[] {
  return list
    .filter((l) => (!f.kind || l.kind === f.kind) && inPriceRange(l, f.price))
    .sort((a, b) => (f.sort === "price-asc" ? a.price - b.price : b.price - a.price));
}

// The Listings URL for the current filters with some of them changed
// (a key set to undefined clears that filter).
export function filtersHref(f: ListingFilters, change: Partial<ListingFilters>) {
  const next = { ...f, ...change };
  const params = new URLSearchParams();
  if (next.kind) params.set("kind", next.kind);
  if (next.price) params.set("price", next.price);
  if (next.sort !== "price-desc") params.set("sort", next.sort);
  const qs = params.toString();
  return qs ? `/listings?${qs}` : "/listings";
}
