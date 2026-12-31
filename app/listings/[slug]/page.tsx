import type { Metadata } from "next";
import { Anchor, ButtonLink, Buttons } from "@/components/button";
import { Card } from "@/components/card";
import { Gallery } from "@/components/gallery";
import { HillBand } from "@/components/hill-band";
import { ListingCards } from "@/components/listing-card";
import { MapFrame } from "@/components/map-frame";
import { ShowingForm } from "@/components/office-forms";
import { Page } from "@/components/page";
import { Rows } from "@/components/rows";
import { Section } from "@/components/section";
import { SideTitle, Title } from "@/components/title";
import { LISTINGS, listingAt, summaryOf } from "@/data/listings";
import { filtersHref } from "@/lib/filters";
import { CALL } from "@/lib/links";
import { factRows, kindOf, listingMap, photosOf, priceOf, townOf, type Listing } from "@/lib/listing";

/** Any other address is a page that isn't there. */
export const dynamicParams = false;

export const generateStaticParams = () => LISTINGS.map(({ slug }) => ({ slug }));

/** As much of it as Google shows. */
const DESCRIPTION = 150;
const MORE = 3;

type Asked = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Asked): Promise<Metadata> {
  const listing = listingAt((await params).slug);
  return { title: `${listing.street}, ${listing.city}`, description: `${priceOf(listing)}. ${listing.description.slice(0, DESCRIPTION)}…` };
}

/** Others of the same kind, the closest in price first. */
const similarTo = ({ kind, slug, price }: Listing) =>
  LISTINGS.filter((l) => l.kind === kind && l.slug !== slug)
    .sort((a, b) => Math.abs(a.price - price) - Math.abs(b.price - price))
    .slice(0, MORE);

export default async function ListingPage({ params }: Asked) {
  const listing = listingAt((await params).slug);
  const kind = kindOf(listing);
  const address = `${listing.street}, ${listing.city}`;
  const similar = similarTo(listing);

  return (
    <Page>
      <div className="wrap pt-6 pb-16 md:pt-8">
        <Anchor href="/listings" className="link">
          ← All listings
        </Anchor>
        <div className="mt-8 grid gap-8 md:grid-cols-[1.4fr_1fr] lg:grid-cols-[1.55fr_1fr] lg:gap-10">
          <Gallery photos={photosOf(listing)} label={`Photos of ${address}`} />
          <div>
            <span className="rider">{kind.one}</span>
            <p className="price-large mt-4 mb-3">{priceOf(listing)}</p>
            <h1 className="side-title">{listing.street}</h1>
            <p className="quiet mb-6">{townOf(listing)}</p>
            <Rows rows={factRows(listing)} />
            <div className="mt-6">
              <Buttons>
                <ButtonLink href="#showing">Request a showing</ButtonLink>
                <ButtonLink line href={CALL}>
                  Call the office
                </ButtonLink>
              </Buttons>
            </div>
          </div>
        </div>
      </div>

      <Section tone="stone">
        <div className="grid gap-12 lg:grid-cols-[1.55fr_1fr] lg:gap-10">
          <div>
            <SideTitle>About this property</SideTitle>
            <p className="mb-12 max-w-168">{listing.description}</p>
            <SideTitle>Where it is</SideTitle>
            <MapFrame title={`Map of ${address}`} src={listingMap(listing)} />
            {listing.approxLocation && <p className="small mt-2">Approximate area only. Call the office for exact directions.</p>}
          </div>
          <div id="showing">
            <SideTitle>Request a showing</SideTitle>
            <Card>
              <ShowingForm address={address} />
            </Card>
          </div>
        </div>
      </Section>

      {similar.length > 0 && (
        <>
          <HillBand />
          <Section tone="stone">
            <Title
              side={
                <ButtonLink line small href={filtersHref({ kind: kind.key })}>
                  Browse {kind.label.toLowerCase()}
                </ButtonLink>
              }
            >
              More like this
            </Title>
            <ListingCards listings={similar.map(summaryOf)} />
          </Section>
        </>
      )}
    </Page>
  );
}
