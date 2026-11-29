import Image from "next/image";
import Link from "next/link";
import { KINDS, factsLine, formatPrice, photoAlt, photoSrc, type ListingSummary } from "@/lib/listing-utils";

const kindLabel = (k: ListingSummary["kind"]) => KINDS.find((x) => x.key === k)?.label ?? k;

export default function ListingCard({ listing, sizes = "(max-width: 768px) 100vw, 360px" }: { listing: ListingSummary; sizes?: string }) {
  return (
    <Link href={`/listings/${listing.slug}`} className="card group flex flex-col transition-transform duration-200 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-rule bg-stone">
        <Image
          src={photoSrc(listing, 0)}
          alt={photoAlt(listing, 0)}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="rider absolute left-3 top-3">{kindLabel(listing.kind)}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="display text-[28px] leading-none">{formatPrice(listing.price)}</p>
        <p className="mt-2 font-bold">{listing.street}</p>
        <p className="text-ink-2">
          {listing.city}, MI {listing.zip}
        </p>
        {listing.water ? <p className="mt-2 text-[15px] font-semibold text-ink-2">{listing.water}</p> : null}
        <p className="mt-auto pt-3 text-[14px] text-ink-2">{factsLine(listing)}</p>
      </div>
    </Link>
  );
}
