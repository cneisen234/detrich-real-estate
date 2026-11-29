import type { Metadata } from "next";
import { Suspense } from "react";
import HillBand from "@/components/HillBand";
import ListingsBrowser from "@/components/ListingsBrowser";
import ListingsView from "@/components/ListingsView";
import { DEFAULT_FILTERS, allListings, summarize } from "@/lib/listings";

export const metadata: Metadata = {
  title: "Listings",
  description: "Homes, cabins, land and businesses for sale in northern Michigan from Detrich Real Estate in Mio.",
};

export default function ListingsPage() {
  const listings = allListings.map(summarize);

  return (
    <>
      <section className="wrap pb-10 pt-12 md:pt-16">
        <p className="label">Listings</p>
        <h1 className="display mt-2 text-[44px] sm:text-[56px] lg:text-[68px]">
          Homes, land &amp; businesses <span className="text-red">for sale.</span>
        </h1>
        <p className="mt-4 max-w-[34rem] text-[19px] text-ink-2">
          All {listings.length} of our active listings.
        </p>
      </section>

      <HillBand />

      <section className="band-stone border-t-0 py-12 md:py-16">
        <div className="wrap">
          <Suspense fallback={<ListingsView listings={listings} filters={DEFAULT_FILTERS} />}>
            <ListingsBrowser listings={listings} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
