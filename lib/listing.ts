// What a listing is, and how it's written. The listings themselves come in at data/listings.ts.

import { count, dollars } from "@/lib/format";
import { mapOf } from "@/lib/links";
import type { Photo } from "@/lib/photo";

/** In the order the site shows them. */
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
  /** For land without a street number: what the map shows. */
  mapQuery?: string;
  /** The map shows the area, not the property itself. */
  approxLocation?: boolean;
  /** State or federal land beside it or near it, in the listing's own words. */
  publicLand?: string;
  description: string;
  /** The MLS's own, one for each photo. Empty where it gave none. */
  captions: string[];
};

/** Without its long description, so a page of cards doesn't send every one of them. */
export type ListingSummary = Omit<Listing, "description">;

export const kindOf = ({ kind }: ListingSummary) => KINDS.find((k) => k.key === kind) ?? KINDS[0];

export const pageOf = ({ slug }: ListingSummary) => `/listings/${slug}`;

export const townOf = ({ city, zip }: ListingSummary) => `${city}, MI ${zip}`;

const bathsOf = ({ fullBaths = 0, halfBaths = 0 }: ListingSummary) => fullBaths + halfBaths / 2;

/** A building's own size says little about a business for sale. */
const sizeOf = ({ kind, sqft }: ListingSummary) => (sqft && kind !== "commercial" ? sqft.toLocaleString("en-US") : undefined);

/** One line for a card: "3 beds · 2 baths · 1,584 sq ft · 2.22 acres". */
export function factsLine(l: ListingSummary): string {
  const baths = bathsOf(l);
  const size = sizeOf(l);
  return [l.beds && count(l.beds, "bed"), baths && count(baths, "bath"), size && `${size} sq ft`, l.acres && count(l.acres, "acre")].filter(Boolean).join(" · ");
}

/** Only the facts this listing has. */
export function factRows(l: ListingSummary): [label: string, value: string][] {
  const rows: [string, string | number | undefined][] = [
    ["Bedrooms", l.beds],
    ["Bathrooms", bathsOf(l)],
    ["Square feet", sizeOf(l)],
    ["Acres", l.acres?.toLocaleString("en-US")],
    ["Year built", l.yearBuilt],
    ["Water", l.water],
    ["County", `${l.county} County`],
    ["MLS #", l.mls],
  ];
  return rows.flatMap(([label, value]): [string, string][] => (value ? [[label, String(value)]] : []));
}

export const priceOf = ({ price }: ListingSummary) => dollars(price);

/** Said from the MLS's caption where there is one. What's in a photo is never guessed. */
export function photoOf(l: ListingSummary, i = 0): Photo {
  const name = l.captions[i] || undefined;
  return { src: `/photos/listings/${l.slug}-${String(i + 1).padStart(2, "0")}.webp`, alt: `${name ?? `Photo ${i + 1} of`} ${l.street}, ${l.city}`, name };
}

export const photosOf = (l: ListingSummary) => l.captions.map((_, i) => photoOf(l, i));

export const listingMap = (l: ListingSummary) => mapOf(l.mapQuery ?? `${l.street}, ${townOf(l)}`);
