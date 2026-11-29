import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Gallery from "@/components/Gallery";
import HillBand from "@/components/HillBand";
import ListingCard from "@/components/ListingCard";
import ShowingForm from "@/components/ShowingForm";
import { detrich } from "@/lib/detrich";
import { KINDS, allListings, formatPrice, getListing, mapEmbedFor, photos, summarize, type Listing } from "@/lib/listings";

// Every listing is prerendered. Any other address hits notFound() below.
// (dynamicParams = false isn't allowed with cacheComponents in Next 16.4.)
export function generateStaticParams() {
  return allListings.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/listings/[slug]">): Promise<Metadata> {
  const listing = getListing((await params).slug);
  if (!listing) return {};
  return {
    title: `${listing.street}, ${listing.city}`,
    description: `${formatPrice(listing.price)}. ${listing.description.slice(0, 150)}…`,
  };
}

// The facts table: only the facts this listing has.
function facts(l: Listing): [string, string][] {
  const rows: [string, string | undefined][] = [
    ["Bedrooms", l.beds?.toString()],
    ["Bathrooms", l.fullBaths ? String(l.fullBaths + (l.halfBaths ?? 0) * 0.5) : undefined],
    ["Square feet", l.sqft && l.kind !== "commercial" ? l.sqft.toLocaleString("en-US") : undefined],
    ["Acres", l.acres?.toLocaleString("en-US", { maximumFractionDigits: 2 })],
    ["Year built", l.yearBuilt?.toString()],
    ["Water", l.water],
    ["County", `${l.county} County`],
    ["MLS #", l.mls],
  ];
  return rows.filter((r): r is [string, string] => Boolean(r[1]));
}

// Other listings of the same kind, closest in price first.
function similar(l: Listing) {
  return allListings
    .filter((o) => o.kind === l.kind && o.slug !== l.slug)
    .sort((a, b) => Math.abs(a.price - l.price) - Math.abs(b.price - l.price))
    .slice(0, 3);
}

// The listing is read from the URL inside <Suspense>, so moving between pages
// shows this shell instantly while the listing loads. Direct visits are fully
// prerendered for every listing (generateStaticParams), so they never see it.
export default function ListingPage({ params }: PageProps<"/listings/[slug]">) {
  return (
    <Suspense fallback={<ListingShell />}>
      {params.then(({ slug }) => (
        <ListingContent slug={slug} />
      ))}
    </Suspense>
  );
}

function ListingShell() {
  return (
    <section className="wrap pb-14 pt-6 md:pt-8" aria-busy="true">
      <Link href="/listings" className="text-[15px] font-bold underline-offset-4 hover:underline">
        ← All listings
      </Link>
      <div className="mt-5 grid gap-8 md:grid-cols-[1.4fr_1fr] lg:grid-cols-[1.55fr_1fr] lg:gap-10">
        <div className="aspect-[3/2] rounded-[16px] border-[1.5px] border-rule bg-stone" />
        <div className="space-y-4">
          <div className="h-7 w-24 rounded-[7px] bg-stone" />
          <div className="h-12 w-56 rounded-[10px] bg-stone" />
          <div className="h-8 w-72 max-w-full rounded-[10px] bg-stone" />
        </div>
      </div>
    </section>
  );
}

function ListingContent({ slug }: { slug: string }) {
  const listing = getListing(slug);
  if (!listing) notFound();

  const kind = KINDS.find((k) => k.key === listing.kind)!;
  const address = `${listing.street}, ${listing.city}`;
  const more = similar(listing);

  return (
    <>
      <section className="wrap pb-14 pt-6 md:pt-8">
        <Link href="/listings" className="text-[15px] font-bold underline-offset-4 hover:underline">
          ← All listings
        </Link>

        <div className="mt-5 grid gap-8 md:grid-cols-[1.4fr_1fr] lg:grid-cols-[1.55fr_1fr] lg:gap-10">
          <Gallery photos={photos(listing)} label={`Photos of ${address}`} />

          <aside className="md:sticky md:top-24 md:self-start">
            <span className="rider">{kind.one}</span>
            <p className="display mt-4 text-[44px] leading-none md:text-[52px]">{formatPrice(listing.price)}</p>
            <h1 className="display mt-3 text-[28px] md:text-[32px]">{listing.street}</h1>
            <p className="text-[18px] text-ink-2">
              {listing.city}, Michigan {listing.zip}
            </p>

            <dl className="mt-6 divide-y divide-rule border-y border-rule">
              {facts(listing).map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-2.5">
                  <dt className="text-ink-2">{label}</dt>
                  <dd className="text-right font-bold">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#showing" className="btn btn-ink">
                Request a showing
              </a>
              <a href={detrich.phoneHref} className="btn btn-outline">
                Call the office
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="band-stone py-14 md:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[1.55fr_1fr] lg:gap-10">
          <div>
            <p className="label">About this property</p>
            <p className="mt-3 max-w-[42rem] text-[18px] leading-relaxed">{listing.description}</p>

            <p className="label mt-12">Where it is</p>
            <div className="mt-3 rounded-[18px] border-[1.5px] border-rule bg-paper p-2.5">
              <iframe
                title={`Map of ${address}`}
                src={mapEmbedFor(listing)}
                className="block aspect-[16/10] w-full rounded-[12px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            {listing.approxLocation ? (
              <p className="mt-2 text-[14px] text-ink-2">Approximate area only. Call the office for exact directions.</p>
            ) : null}
          </div>

          <div id="showing" className="scroll-mt-24">
            <p className="label">See it in person</p>
            <h2 className="display mt-2 text-[34px]">Request a showing</h2>
            <div className="mt-5 rounded-[16px] border-[1.5px] border-rule bg-paper p-5 md:p-6">
              <ShowingForm address={address} />
            </div>
          </div>
        </div>
      </section>

      {more.length > 0 ? (
        <>
          <HillBand />
          <section className="band-stone border-t-0 py-14 md:py-20">
            <div className="wrap">
              <div className="flex flex-wrap items-end justify-between gap-5">
                <h2 className="display text-[34px] md:text-[44px]">More like this</h2>
                <Link href={`/listings?kind=${kind.key}`} className="btn btn-outline btn-sm">
                  Browse {kind.label.toLowerCase()}
                </Link>
              </div>
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {more.map((l) => (
                  <ListingCard key={l.slug} listing={summarize(l)} />
                ))}
              </div>
            </div>
          </section>
        </>
      ) : null}
    </>
  );
}
