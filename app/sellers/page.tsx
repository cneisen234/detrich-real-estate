import type { Metadata } from "next";
import { ButtonLink, Buttons } from "@/components/button";
import { Card } from "@/components/card";
import { Hero } from "@/components/hero";
import { Hours } from "@/components/hours";
import { ListingCard } from "@/components/listing-card";
import { SellingForm } from "@/components/office-forms";
import { Office } from "@/components/office";
import { Page } from "@/components/page";
import { Section } from "@/components/section";
import { SideTitle, Title } from "@/components/title";
import { YardSign } from "@/components/yard-sign";
import { LISTINGS, countBy, listingAt, summaryOf } from "@/data/listings";
import { business } from "@/lib/detrich-real-estate";
import { dollars } from "@/lib/format";
import { CALL } from "@/lib/links";
import { KINDS, pageOf } from "@/lib/listing";

export const metadata: Metadata = {
  title: "List with us",
  description: "Selling a home, cabin, land or business around Mio? Tell the Detrich Real Estate office about it.",
};

/** The red cabin, like the house in their logo. */
const EXAMPLE = listingAt("855-w-cherry-creek-rd-mio");

/** What app/listings/[slug]/page.tsx shows for each. */
const ON_ITS_PAGE = ["Photo gallery", "Property details", "Full description", "Map", "Showing requests"];

const PRICES = LISTINGS.map((l) => l.price);
const COUNTIES = countBy("county");

const LISTED = [
  { what: "Active listings", number: LISTINGS.length, more: KINDS.map((k) => `${LISTINGS.filter((l) => l.kind === k.key).length} ${k.label.toLowerCase()}`).join(" · ") },
  { what: "Counties", number: COUNTIES.length, more: COUNTIES.map(([county, many]) => `${county} ${many}`).join(" · ") },
  { what: "Asking prices from", number: dollars(Math.min(...PRICES)), more: `to ${dollars(Math.max(...PRICES))}` },
];

export default function Sellers() {
  return (
    <Page>
      <Hero
        title={
          <>
            Selling a place <em>around Mio?</em>
          </>
        }
        intro="Homes, cabins, land and businesses. Tell us about your property below, or call the office."
        side={<YardSign forSale />}
      >
        <Buttons>
          <ButtonLink href="#tell-us">Tell us about it</ButtonLink>
          <ButtonLink line href={CALL}>
            Call the office
          </ButtonLink>
        </Buttons>
      </Hero>

      <Section tone="stone">
        <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="mx-auto w-full max-w-95 -rotate-[1.5deg] md:mx-0">
            <ListingCard listing={summaryOf(EXAMPLE)} />
          </div>
          <div>
            <Title intro="Like this one on Cherry Creek Road.">Your listing gets its own page</Title>
            <ul className="rows mb-8 max-w-104 font-bold">
              {ON_ITS_PAGE.map((what) => (
                <li key={what} className="py-3">
                  {what}
                </li>
              ))}
            </ul>
            <ButtonLink line small href={pageOf(EXAMPLE)}>
              See the full listing
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section tone="ink">
        <Title>What we have listed</Title>
        <dl className="mb-12 grid gap-8 md:grid-cols-3 md:gap-10">
          {LISTED.map(({ what, number, more }) => (
            <div key={what} className="ruled">
              <dt className="quiet">{what}</dt>
              <dd className="price-large my-2">{number}</dd>
              <dd className="quiet">{more}</dd>
            </div>
          ))}
        </dl>
        <ButtonLink href="/listings">See them all</ButtonLink>
      </Section>

      <Section id="tell-us">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <Title>Tell us about your property</Title>
            <Card>
              <SellingForm />
            </Card>
          </div>
          <div>
            <SideTitle>Or talk to us</SideTitle>
            <p className="font-bold">{business.agent.name}</p>
            <p className="quiet mb-5">{business.agent.title}</p>
            <ButtonLink href={CALL}>{business.phone}</ButtonLink>
            <div className="mt-8 grid gap-5">
              <Office />
              <Hours />
            </div>
          </div>
        </div>
      </Section>
    </Page>
  );
}
