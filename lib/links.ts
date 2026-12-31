import { business } from "@/lib/detrich-real-estate";

const { street, town, state, zip } = business.address;

export const TOWN_LINE = `${town}, ${state} ${zip}`;
export const CALL = `tel:+1${business.phone.replace(/\D/g, "")}`;
export const WRITE = `mailto:${business.email}`;

/** Their name comes first, so the pin on the map shows it and not only a street number. */
const OFFICE = [business.name, street, TOWN_LINE].join(", ");

export const DIRECTIONS = `https://www.google.com/maps/dir/?${new URLSearchParams({ api: "1", destination: OFFICE })}`;

/** A map to show on a page, with its pin at this place. */
export const mapOf = (place: string) => `https://www.google.com/maps?${new URLSearchParams({ q: place, output: "embed" })}`;

export const OFFICE_MAP = mapOf(OFFICE);
