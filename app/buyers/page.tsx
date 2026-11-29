import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HillBand from "@/components/HillBand";
import { detrich } from "@/lib/detrich";
import {
  DEFAULT_FILTERS,
  PRICE_RANGES,
  allListings,
  factsLine,
  filtersHref,
  formatPrice,
  getListing,
  inPriceRange,
  nearPublicLand,
  photoAlt,
  photoSrc,
} from "@/lib/listings";

export const metadata: Metadata = {
  title: "Buyers",
  description: "Homes, cabins and land for sale around Mio, including listings next to state and federal land.",
};

// The two hero photos: a home inside federal forest, and the lake at a lot bordering state land.
const heroBig = getListing("2401-pearsall-rd-fairview")!;
const heroSmall = getListing("2391-kenneth-rd-mio")!;

export default function Buyers() {
  const publicLand = nearPublicLand();
  const priceRanges = PRICE_RANGES.map((p) => ({
    ...p,
    count: allListings.filter((l) => inPriceRange(l, p.key)).length,
  })).filter((p) => p.count > 0);
  const agent = detrich.agents[0];

  return (
    <>
      {/* Hero: the question, and two of their listings' photos. */}
      <section className="overflow-hidden">
        <div className="wrap grid items-center gap-12 pb-14 pt-12 md:pt-16 lg:grid-cols-[1fr_1fr] lg:pb-16 lg:pt-20">
          <div>
            <p className="label">Buyers</p>
            <h1 className="display mt-3 text-balance text-[44px] sm:text-[56px] lg:text-[62px]">
              Looking for land, a cabin <span className="whitespace-nowrap text-red">or a home?</span>
            </h1>
            <p className="mt-6 max-w-[30rem] text-[19px] text-ink-2">
              Start with what&apos;s for sale. When something catches your eye, request a showing from the listing or call the
              office.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/listings" className="btn btn-ink">
                See the listings
              </Link>
              <a href={detrich.phoneHref} className="btn btn-outline">
                Call the office
              </a>
            </div>
          </div>

          {/* Matted photos, the small one overlapping with a slight tilt. */}
          <div className="relative mx-auto w-full max-w-[620px] pb-16 sm:pb-20 lg:pb-12">
            <Link
              href={`/listings/${heroBig.slug}`}
              className="relative block aspect-[3/2] overflow-hidden rounded-[18px] border-[8px] border-paper shadow-[0_18px_40px_-18px_rgba(25,21,16,0.45)] ring-1 ring-rule"
            >
              <Image
                src={photoSrc(heroBig, 0)}
                alt={photoAlt(heroBig, 0)}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) 92vw, 560px"
                className="object-cover"
              />
            </Link>
            <Link
              href={`/listings/${heroSmall.slug}`}
              className="absolute bottom-0 right-3 block aspect-[4/3] w-[48%] rotate-[2.5deg] overflow-hidden rounded-[14px] border-[7px] border-paper shadow-[0_18px_36px_-16px_rgba(25,21,16,0.5)] ring-1 ring-rule sm:right-6"
            >
              <Image
                src={photoSrc(heroSmall, 0)}
                alt={photoAlt(heroSmall, 0)}
                fill
                sizes="(max-width: 1024px) 45vw, 270px"
                className="object-cover"
              />
            </Link>
          </div>
        </div>
      </section>

      <HillBand />

      {/* The listings whose own descriptions put them next to or near state or federal land. */}
      <section className="band-stone !border-t-0 py-16 md:py-20">
        <div className="wrap">
          <p className="label">Next to public land</p>
          <h2 className="display mt-2 max-w-[40rem] text-[38px] md:text-[48px]">
            Near state &amp; federal forest
          </h2>
          <p className="mt-4 max-w-[36rem] text-[18px] text-ink-2">
            {publicLand.length} of our listings border or sit near state land or the Huron National Forest.
          </p>

          <ul className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5">
            {publicLand.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`/listings/${l.slug}`}
                  className="card group grid h-full grid-cols-[120px_1fr] transition-transform duration-200 hover:-translate-y-0.5 sm:grid-cols-[180px_1fr]"
                >
                  <div className="relative min-h-[132px] overflow-hidden border-r border-rule bg-stone">
                    <Image
                      src={photoSrc(l, 0)}
                      alt={photoAlt(l, 0)}
                      fill
                      sizes="(max-width: 640px) 120px, 180px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-col p-4 sm:p-5">
                    <p className="flex items-start gap-2 text-[14px] font-bold leading-snug text-red">
                      <svg className="mt-px h-4 w-3 shrink-0" fill="currentColor" aria-hidden="true">
                        <use href="#fir" width="100%" height="100%" />
                      </svg>
                      {l.publicLand}
                    </p>
                    <p className="display mt-2 text-[26px] leading-none">{formatPrice(l.price)}</p>
                    <p className="mt-1.5 font-bold">{l.street}</p>
                    <p className="text-[15px] text-ink-2">{l.city}</p>
                    <p className="mt-auto pt-2 text-[14px] text-ink-2">{factsLine(l)}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Browse by price: real counts, straight into the filtered listings. */}
      <section className="py-16 md:py-24">
        <div className="wrap">
          <p className="label">By price</p>
          <h2 className="display mt-2 text-[38px] md:text-[48px]">What&apos;s your budget?</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {priceRanges.map((p) => (
              <Link
                key={p.key}
                href={filtersHref(DEFAULT_FILTERS, { price: p.key })}
                className="group flex flex-col rounded-[16px] border-[1.5px] border-ink p-5 transition-colors hover:bg-ink hover:text-paper md:p-6"
              >
                <span className="display text-[26px] leading-tight md:text-[32px]">{p.label}</span>
                <span className="mt-6 flex items-center justify-between text-[15px] font-bold">
                  {p.count} {p.count === 1 ? "listing" : "listings"}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Seeing a place: the one deep ink field on the page. */}
      <section className="on-ink bg-ink text-paper">
        <div className="wrap py-16 md:py-20">
          <h2 className="display text-[40px] md:text-[54px]">See a place in person</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            <li className="border-t border-paper/25 pt-5">
              <span className="hand text-[30px] text-paper/80">1.</span>
              <h3 className="display mt-1 text-[26px]">Pick a listing</h3>
              <p className="mt-2 text-paper/85">
                All {allListings.length} of our listings are here, with photos, the facts and a map.
              </p>
            </li>
            <li className="border-t border-paper/25 pt-5">
              <span className="hand text-[30px] text-paper/80">2.</span>
              <h3 className="display mt-1 text-[26px]">Ask for a showing</h3>
              <p className="mt-2 text-paper/85">Request one from the listing page, or call the office.</p>
            </li>
            <li className="border-t border-paper/25 pt-5">
              <span className="hand text-[30px] text-paper/80">3.</span>
              <h3 className="display mt-1 text-[26px]">Stop by the office</h3>
              <p className="mt-2 text-paper/85">
                {detrich.street} in {detrich.city}. Ask for {agent.name}, {agent.title}.
              </p>
            </li>
          </ol>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/listings" className="btn btn-ink">
              See the listings
            </Link>
            <a href={detrich.phoneHref} className="btn btn-outline">
              Call the office
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
