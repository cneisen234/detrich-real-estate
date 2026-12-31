import type { Metadata } from "next";
import Image from "next/image";
import { Anchor, ButtonLink, Buttons } from "@/components/button";
import { Hero } from "@/components/hero";
import { Office } from "@/components/office";
import { Page } from "@/components/page";
import { Picture } from "@/components/picture";
import { Rows } from "@/components/rows";
import { Section } from "@/components/section";
import { Title } from "@/components/title";
import { countBy, listingAt } from "@/data/listings";
import { business } from "@/lib/detrich-real-estate";
import { CALL } from "@/lib/links";
import { photoOf } from "@/lib/listing";

export const metadata: Metadata = {
  title: "About",
  description: "Detrich Real Estate, LLC: a real estate office at 607 S. Morenci Avenue in Mio, Michigan.",
};

/** Mio from the air: the pond and Morenci Avenue. */
const MIO = photoOf(listingAt("701-n-morenci-ave-mio"), 1);

/** Michael's own card, drawn again. */
const BusinessCard = () => (
  <div className="business-card mx-auto w-full max-w-110 rotate-[1.5deg]">
    <div className="grid gap-6">
      <div className="flex items-center gap-4">
        <Image src="/brand/detrich-logo.png" alt="" width={64} height={70} />
        <p className="side-title">{business.name}</p>
      </div>
      <div className="ruled">
        <p className="side-title">{business.agent.name}</p>
        <p className="quiet">{business.agent.title}</p>
      </div>
      <div className="flex flex-wrap justify-between gap-4">
        <Office />
        <Anchor href={CALL} className="link">
          {business.phone}
        </Anchor>
      </div>
    </div>
  </div>
);

export default function About() {
  return (
    <Page>
      <Hero
        title={
          <>
            A real estate office <em>in Mio.</em>
          </>
        }
        intro={`${business.legalName} lists homes, cabins, land and businesses from ${business.address.street}.`}
        side={<BusinessCard />}
      />

      <Section tone="stone">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div className="matted">
            <Picture {...MIO} shape="wide" sizes="(min-width: 64rem) 36rem, 92vw" />
          </div>
          <div>
            <Title>Our listings by town</Title>
            <Rows pairs rows={countBy("city")} />
          </div>
        </div>
      </Section>

      <Section>
        <Title
          side={
            <Buttons>
              <ButtonLink href="/listings">See the listings</ButtonLink>
              <ButtonLink line href="/contact">
                Contact us
              </ButtonLink>
            </Buttons>
          }
        >
          Come see what’s for sale.
        </Title>
      </Section>
    </Page>
  );
}
