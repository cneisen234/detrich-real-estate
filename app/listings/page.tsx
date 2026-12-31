import type { Metadata } from "next";
import { Suspense } from "react";
import { HillBand } from "@/components/hill-band";
import { ListingsBrowser } from "@/components/listings-browser";
import { ListingsView } from "@/components/listings-view";
import { Page } from "@/components/page";
import { Section } from "@/components/section";
import { PageTitle } from "@/components/title";
import { LISTINGS, summaryOf } from "@/data/listings";

export const metadata: Metadata = {
  title: "Listings",
  description: "Homes, cabins, land and businesses for sale in northern Michigan from Detrich Real Estate in Mio.",
};

export default function ListingsPage() {
  const listings = LISTINGS.map(summaryOf);
  return (
    <Page>
      <div className="wrap pt-12 pb-10 md:pt-16">
        <PageTitle>
          Homes, land &amp; businesses <em>for sale.</em>
        </PageTitle>
      </div>
      <HillBand />
      <Section tone="stone">
        <Suspense fallback={<ListingsView listings={listings} filters={{}} />}>
          <ListingsBrowser listings={listings} />
        </Suspense>
      </Section>
    </Page>
  );
}
