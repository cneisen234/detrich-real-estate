import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HillBand from "@/components/HillBand";
import { detrich } from "@/lib/detrich";
import { allListings, getListing, photoAlt, photoSrc } from "@/lib/listings";

export const metadata: Metadata = {
  title: "About",
  description: "Detrich Real Estate, LLC: a real estate office at 607 S. Morenci Avenue in Mio, Michigan.",
};

// An aerial over Mio (the dam pond and Morenci Avenue), from their listing at 701 N Morenci Ave.
const mio = getListing("701-n-morenci-ave-mio")!;
const MIO_PHOTO = 1;

export default function About() {
  // Their listings right now, counted by town.
  const towns = Object.entries(
    allListings.reduce<Record<string, number>>((acc, l) => ({ ...acc, [l.city]: (acc[l.city] ?? 0) + 1 }), {}),
  ).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const agent = detrich.agents[0];

  return (
    <>
      {/* Hero: who they are, and their business card (where the site's look came from). */}
      <section className="overflow-hidden">
        <div className="wrap grid items-center gap-12 pb-14 pt-12 md:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:pb-16 lg:pt-20">
          <div>
            <p className="label">About</p>
            <h1 className="display mt-3 text-balance text-[44px] sm:text-[56px] lg:text-[68px]">
              A real estate office <span className="whitespace-nowrap text-red">in Mio.</span>
            </h1>
            <p className="mt-6 max-w-[30rem] text-[19px] text-ink-2">
              {detrich.legalName} lists homes, cabins, land and businesses from {detrich.street}.
            </p>
          </div>

          {/* Michael's card, redrawn: paper, a hairline frame, a slight tilt. */}
          <div className="mx-auto w-full max-w-[440px] rotate-[1.5deg]">
            <div className="rounded-[10px] border-[1.5px] border-rule bg-paper p-2.5 shadow-[0_22px_44px_-22px_rgba(25,21,16,0.5)]">
              <div className="flex flex-col gap-6 rounded-[6px] border border-ink p-6 sm:p-7">
                <div className="flex items-center gap-4">
                  <Image src="/brand/detrich-logo.png" alt="" width={64} height={70} className="h-auto w-16" />
                  <p className="display text-[24px] leading-tight">{detrich.name}</p>
                </div>
                <div className="border-t border-rule pt-5">
                  <p className="display text-[26px] leading-tight">{agent.name}</p>
                  <p className="text-ink-2">{agent.title}</p>
                </div>
                <div className="grid gap-1 text-[15px] sm:grid-cols-2 sm:gap-4">
                  <p>
                    {detrich.street}
                    <br />
                    {detrich.poBox}
                    <br />
                    {detrich.city}, {detrich.state} {detrich.zip}
                  </p>
                  <p className="sm:text-right">
                    <a href={detrich.phoneHref} className="font-bold underline-offset-4 hover:underline">
                      {detrich.phone}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HillBand />

      {/* Where their listings are: Mio from the air, and the towns with a count each. */}
      <section className="band-stone !border-t-0 py-16 md:py-20">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[18px] border-[8px] border-paper shadow-[0_18px_40px_-18px_rgba(25,21,16,0.45)] ring-1 ring-rule">
            <Image
              src={photoSrc(mio, MIO_PHOTO)}
              alt={photoAlt(mio, MIO_PHOTO)}
              fill
              sizes="(max-width: 1024px) 92vw, 620px"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="display text-[38px] md:text-[48px]">Our listings by town</h2>
            <ul className="mt-8 grid grid-cols-2 gap-x-8 border-t border-rule">
              {towns.map(([town, n]) => (
                <li key={town} className="flex justify-between gap-3 border-b border-rule py-2.5">
                  <span className="font-bold">{town}</span>
                  <span className="text-ink-2">{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Next steps. */}
      <section className="py-16 md:py-20">
        <div className="wrap flex flex-wrap items-end justify-between gap-8">
          <h2 className="display text-[38px] md:text-[48px]">Come see what&apos;s for sale.</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/listings" className="btn btn-ink">
              See the listings
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
