import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, Buttons } from "@/components/button";
import { Tiles } from "@/components/card";
import { Hero } from "@/components/hero";
import { PublicLandCard } from "@/components/listing-card";
import { Page } from "@/components/page";
import { Picture } from "@/components/picture";
import { Section } from "@/components/section";
import { SmallTitle, Title } from "@/components/title";
import { LISTINGS, listingAt, summaryOf } from "@/data/listings";
import { business } from "@/lib/detrich-real-estate";
import { filtered, filtersHref, PRICE_RANGES } from "@/lib/filters";
import { count } from "@/lib/format";
import { CALL } from "@/lib/links";
import { pageOf, photoOf } from "@/lib/listing";

export const metadata: Metadata = {
  title: "Buyers",
  description: "Homes, cabins and land for sale around Mio, including listings next to state and federal land.",
};

const HOME = listingAt("2401-pearsall-rd-fairview");
const LAKE = listingAt("2391-kenneth-rd-mio");

const STEPS = [
  { title: "Pick a listing", words: `All ${LISTINGS.length} of our listings are here, with photos, property details and a map.` },
  { title: "Ask for a showing", words: "Request one from the listing page, or call the office." },
  { title: "Stop by the office", words: `${business.address.street} in ${business.address.town}. Ask for ${business.agent.name}, ${business.agent.title}.` },
];

export default function Buyers() {
  const publicLand = LISTINGS.filter((l) => l.publicLand).map(summaryOf);
  return (
    <Page>
      <Hero
        title={
          <>
            Looking for land, a cabin <em>or a home?</em>
          </>
        }
        intro="Start with what’s for sale. When something catches your eye, request a showing from the listing or call the office."
        side={
          <div className="relative mx-auto w-full max-w-155 pb-16 sm:pb-20 lg:pb-12">
            <Link href={pageOf(HOME)} className="matted block">
              <Picture {...photoOf(HOME)} shape="wide" sizes="(min-width: 64rem) 31rem, 92vw" first />
            </Link>
            <Link href={pageOf(LAKE)} className="matted absolute right-3 bottom-0 block w-[48%] rotate-[2.5deg] sm:right-6">
              <Picture {...photoOf(LAKE)} shape="card" sizes="(min-width: 64rem) 15rem, 45vw" first />
            </Link>
          </div>
        }
      >
        <Buttons>
          <ButtonLink href="/listings">See the listings</ButtonLink>
          <ButtonLink line href={CALL}>
            Call the office
          </ButtonLink>
        </Buttons>
      </Hero>

      <Section tone="stone">
        <Title intro={`${publicLand.length} of our listings border or sit near state land or the Huron National Forest.`}>Near state &amp; federal forest</Title>
        <ul className="grid gap-4 md:grid-cols-2 md:gap-5">
          {publicLand.map((l) => (
            <li key={l.slug}>
              <PublicLandCard listing={l} />
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Title>What’s your budget?</Title>
        <Tiles>
          {PRICE_RANGES.map(({ key, label }) => (
            <li key={key}>
              <Link href={filtersHref({ price: key })} className="price-tile">
                <span className="price">{label}</span>
                <span className="flex justify-between font-bold">
                  {count(filtered(LISTINGS, { price: key }).length, "listing")}
                  <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </Tiles>
      </Section>

      <Section tone="ink">
        <Title>See a place in person</Title>
        <ol className="mb-12 grid gap-8 md:grid-cols-3 md:gap-10">
          {STEPS.map(({ title, words }, i) => (
            <li key={title} className="ruled">
              <span className="hand" aria-hidden="true">
                {i + 1}.
              </span>
              <SmallTitle>{title}</SmallTitle>
              <p className="quiet">{words}</p>
            </li>
          ))}
        </ol>
        <Buttons>
          <ButtonLink href="/listings">See the listings</ButtonLink>
          <ButtonLink line href={CALL}>
            Call the office
          </ButtonLink>
        </Buttons>
      </Section>
    </Page>
  );
}
