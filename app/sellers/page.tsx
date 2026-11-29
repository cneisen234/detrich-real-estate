import type { Metadata } from "next";
import Link from "next/link";
import HillBand from "@/components/HillBand";
import ListingCard from "@/components/ListingCard";
import { OpenLine } from "@/components/OpenStatus";
import SellerForm from "@/components/SellerForm";
import YardSign from "@/components/YardSign";
import { detrich } from "@/lib/detrich";
import { allListings, formatPrice, getListing, kindsInUse, summarize } from "@/lib/listings";
import { hoursList } from "@/lib/time";

export const metadata: Metadata = {
  title: "List with us",
  description: "Selling a home, cabin, land or business around Mio? Tell the Detrich Real Estate office about it.",
};

// The example listing: the red log cabin, which echoes the house in their logo.
const example = getListing("855-w-cherry-creek-rd-mio")!;

// What every listing page on this site shows (see app/listings/[slug]/page.tsx).
const onTheListing = ["Photo gallery", "Property details", "Full description", "Map", "Showing requests"];

export default function Sellers() {
  // What the office has listed right now, counted from the listings.
  const counties = Object.entries(
    allListings.reduce<Record<string, number>>((acc, l) => ({ ...acc, [l.county]: (acc[l.county] ?? 0) + 1 }), {}),
  ).sort((a, b) => b[1] - a[1]);
  const prices = allListings.map((l) => l.price);
  const kinds = kindsInUse();
  const agent = detrich.agents[0];

  return (
    <>
      {/* Hero: their yard sign, this time with a For sale rider. */}
      <section className="overflow-hidden">
        <div className="wrap grid items-center gap-10 pb-10 pt-12 md:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:pb-14 lg:pt-20">
          <div>
            <p className="label">List with us</p>
            <h1 className="display mt-3 text-balance text-[44px] sm:text-[56px] lg:text-[68px]">
              Selling a place <span className="whitespace-nowrap text-red">around Mio?</span>
            </h1>
            <p className="mt-6 max-w-[30rem] text-[19px] text-ink-2">
              Homes, cabins, land and businesses. Tell us about your property below, or call the office.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#tell-us" className="btn btn-ink">
                Tell us about it
              </a>
              <a href={detrich.phoneHref} className="btn btn-outline">
                Call the office
              </a>
            </div>
          </div>
          <YardSign className="mx-auto w-full max-w-[420px]" rider={<span className="rider">For sale</span>} />
        </div>
      </section>

      <HillBand />

      {/* How a listing shows up on this site, using a real one. */}
      <section className="band-stone !border-t-0 py-16 md:py-20">
        <div className="wrap grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="mx-auto w-full max-w-[380px] -rotate-[1.5deg] md:mx-0">
            <ListingCard listing={summarize(example)} sizes="(max-width: 768px) 90vw, 380px" />
          </div>
          <div>
            <p className="label">Your listing here</p>
            <h2 className="display mt-2 text-[38px] md:text-[48px]">A page of its own</h2>
            <p className="mt-4 max-w-[34rem] text-[18px] text-ink-2">Like this one on Cherry Creek Road.</p>
            <ul className="mt-8 max-w-[26rem] divide-y divide-rule border-y border-rule">
              {onTheListing.map((item) => (
                <li key={item} className="py-3 font-bold">
                  {item}
                </li>
              ))}
            </ul>
            <Link href={`/listings/${example.slug}`} className="btn btn-outline btn-sm mt-8">
              See the full listing
            </Link>
          </div>
        </div>
      </section>

      {/* What's listed now: real counts, the one deep ink field on the page. */}
      <section className="on-ink bg-ink text-paper">
        <div className="wrap py-16 md:py-20">
          <p className="label !text-paper/70">On the market now</p>
          <h2 className="display mt-2 text-[40px] md:text-[54px]">What we have listed</h2>
          <dl className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-10">
            <div className="border-t border-paper/25 pt-5">
              <dt className="text-paper/75">Active listings</dt>
              <dd className="display mt-1 text-[48px] leading-none md:text-[60px]">{allListings.length}</dd>
              <dd className="mt-3 text-balance text-[15px] text-paper/80">
                {kinds.map((k) => `${k.listings.length} ${k.label.toLowerCase()}`).join(" · ")}
              </dd>
            </div>
            <div className="border-t border-paper/25 pt-5">
              <dt className="text-paper/75">Counties</dt>
              <dd className="display mt-1 text-[48px] leading-none md:text-[60px]">{counties.length}</dd>
              <dd className="mt-3 text-balance text-[15px] text-paper/80">
                {counties.map(([county, n]) => `${county} ${n}`).join(" · ")}
              </dd>
            </div>
            <div className="border-t border-paper/25 pt-5">
              <dt className="text-paper/75">Asking prices</dt>
              <dd className="display mt-1 text-[32px] leading-[1.15] md:text-[38px]">
                {formatPrice(Math.min(...prices))}
                <span className="block text-paper/75">to {formatPrice(Math.max(...prices))}</span>
              </dd>
            </div>
          </dl>
          <Link href="/listings" className="btn btn-ink mt-12">
            See them all
          </Link>
        </div>
      </section>

      {/* Tell us about it: the form, and the office beside it. */}
      <section id="tell-us" className="scroll-mt-20 py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <p className="label">Tell us about it</p>
            <h2 className="display mt-2 text-[38px] md:text-[48px]">Your property</h2>
            <div className="mt-8 rounded-[16px] border-[1.5px] border-rule bg-paper p-5 md:p-7">
              <SellerForm />
            </div>
          </div>
          <aside className="lg:pt-[92px]">
            <p className="label">Or talk to us</p>
            <p className="display mt-2 text-[28px]">{agent.name}</p>
            <p className="text-ink-2">{agent.title}</p>
            <a href={detrich.phoneHref} className="btn btn-ink mt-5">
              {detrich.phone}
            </a>
            <div className="mt-8 border-t border-rule pt-6">
              <p className="font-bold">{detrich.street}</p>
              <p className="text-ink-2">
                {detrich.city}, Michigan {detrich.zip}
              </p>
              <div className="mt-4">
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
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
