import { factsLine, kindOf, pageOf, photoOf, priceOf, townOf, type ListingSummary } from "@/lib/listing";
import { CardLink } from "./card";
import { Picture } from "./picture";

export function ListingCard({ listing }: { listing: ListingSummary }) {
  return (
    <CardLink
      href={pageOf(listing)}
      photo={
        <div className="relative">
          <Picture {...photoOf(listing)} shape="card" sizes="(min-width: 64rem) 23rem, (min-width: 40rem) 50vw, 100vw" />
          <span className="rider absolute top-3 left-3">{kindOf(listing).label}</span>
        </div>
      }
    >
      <p className="price">{priceOf(listing)}</p>
      <p className="mt-2 font-bold">{listing.street}</p>
      <p className="quiet">{townOf(listing)}</p>
      {listing.water && <p className="small mt-2 font-semibold">{listing.water}</p>}
      <p className="small mt-auto pt-3">{factsLine(listing)}</p>
    </CardLink>
  );
}

export const ListingCards = ({ listings }: { listings: ListingSummary[] }) => (
  <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {listings.map((l) => (
      <li key={l.slug}>
        <ListingCard listing={l} />
      </li>
    ))}
  </ul>
);

/** One beside state or federal land, which comes first on it. */
export const PublicLandCard = ({ listing }: { listing: ListingSummary }) => (
  <CardLink wide href={pageOf(listing)} photo={<Picture {...photoOf(listing)} shape="full" sizes="(min-width: 40rem) 12rem, 8rem" />}>
    <p className="flex gap-2 font-bold text-red">
      <svg className="mt-1 h-4 w-3 shrink-0" fill="currentColor" aria-hidden="true">
        <use href="#fir" width="100%" height="100%" />
      </svg>
      {listing.publicLand}
    </p>
    <p className="price mt-2">{priceOf(listing)}</p>
    <p className="mt-2 font-bold">{listing.street}</p>
    <p className="quiet">{townOf(listing)}</p>
    <p className="small mt-auto pt-2">{factsLine(listing)}</p>
  </CardLink>
);
