import Image from "next/image";
import Link from "next/link";
import HillBand from "@/components/HillBand";
import ListingCard from "@/components/ListingCard";
import { OpenLine } from "@/components/OpenStatus";
import YardSign from "@/components/YardSign";
import { detrich, directionsHref, mapsEmbed } from "@/lib/detrich";
import { allListings, featuredListings, kindsInUse, photoAlt, photoSrc } from "@/lib/listings";
import { hoursList } from "@/lib/time";

export default function Home() {
  const featured = featuredListings();
  const kinds = kindsInUse();

  return (
    <>
      {/* Hero: their sign line, and their yard sign with the open/closed rider. */}
      <section className="overflow-hidden">
        <div className="wrap grid items-center gap-10 pb-10 pt-12 md:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:pb-14 lg:pt-20">
          <div>
            <p className="hand text-[30px] md:text-[36px]">{detrich.heroLine}</p>
            <h1 className="display mt-2 text-[46px] sm:text-[60px] lg:text-[76px]">
              Land, cabins &amp; country homes <span className="text-red">around Mio.</span>
            </h1>
            <p className="mt-6 max-w-[30rem] text-[19px] text-ink-2">
              Homes, cabins and land, listed from our office on Morenci Avenue in Mio.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/listings" className="btn btn-ink">
                See the listings
              </Link>
              <Link href="/sellers" className="btn btn-outline">
                List with us
              </Link>
            </div>
          </div>
          <YardSign className="mx-auto w-full max-w-[420px]" />
        </div>
      </section>

      <HillBand />

      {/* Featured listings, on the stone band. */}
      <section className="band-stone !border-t-0 py-16 md:py-20">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="label">On the market</p>
              <h2 className="display mt-2 text-[38px] md:text-[48px]">Featured listings</h2>
            </div>
            <Link href="/listings" className="btn btn-outline btn-sm">
              All {allListings.length} listings
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((l) => (
              <ListingCard key={l.slug} listing={l} />
            ))}
          </div>
        </div>
      </section>

      {/* Browse by kind: real photos, real counts. Only kinds with listings show. */}
      <section className="py-16 md:py-24">
        <div className="wrap">
          <p className="label">Browse</p>
          <h2 className="display mt-2 text-[38px] md:text-[48px]">What are you looking for?</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {kinds.map((k) => {
              // Use a listing that isn't already featured above, so no photo repeats.
              const cover = k.listings.find((l) => !l.featured) ?? k.listings[0];
              return (
                <Link
                  key={k.key}
                  href={`/listings?kind=${k.key}`}
                  className="group relative block aspect-[3/4] overflow-hidden rounded-[16px] border-[1.5px] border-rule"
                >
                  <Image
                    src={photoSrc(cover, 0)}
                    alt={photoAlt(cover, 0)}
                    fill
                    sizes="(max-width: 768px) 50vw, 270px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[rgba(25,21,16,0.85)] via-[rgba(25,21,16,0.15)] to-transparent" />
                  <span className="absolute inset-x-4 bottom-4 text-paper">
                    <span className="display block text-[28px] md:text-[32px]">{k.label}</span>
                    <span className="text-[14px] font-bold opacity-90">
                      {k.listings.length} {k.listings.length === 1 ? "listing" : "listings"}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Selling: the one deep ink field on the page. */}
      <section className="on-ink bg-ink text-paper">
        <div className="wrap grid items-center gap-8 py-16 md:grid-cols-[1.4fr_1fr] md:py-20">
          <div>
            <h2 className="display text-[40px] md:text-[54px]">Thinking of selling?</h2>
            <p className="mt-4 max-w-[34rem] text-[18px] text-paper/85">
              Talk to the office on Morenci Avenue. Right now we have homes, cabins, land and businesses listed across Oscoda,
              Alcona, Montmorency and Crawford counties.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link href="/sellers" className="btn btn-ink">
              List with us
            </Link>
            <a href={detrich.phoneHref} className="btn btn-outline">
              Call the office
            </a>
          </div>
        </div>
      </section>

      {/* Find us: the office, its hours, and the map. */}
      <section className="py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <p className="label">Find us</p>
            <h2 className="display mt-2 text-[38px] md:text-[48px]">{detrich.street}</h2>
            <p className="mt-1 text-[19px] text-ink-2">
              {detrich.city}, Michigan {detrich.zip}
            </p>
            <div className="mt-6">
              <OpenLine />
            </div>
            <ul className="mt-3 max-w-[22rem] space-y-1 text-ink-2">
              {hoursList.map((h) => (
                <li key={h.days} className="flex justify-between gap-4 border-b border-rule pb-1">
                  <span>{h.days}</span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
                Directions
              </a>
              <a href={detrich.phoneHref} className="btn btn-outline">
                {detrich.phone}
              </a>
            </div>
          </div>
          <div className="rounded-[18px] border-[1.5px] border-rule bg-paper p-2.5">
            <iframe
              title={`Map to ${detrich.name}, ${detrich.street}, ${detrich.city}`}
              src={mapsEmbed}
              className="block aspect-[4/3] w-full rounded-[12px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
