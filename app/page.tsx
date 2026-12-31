import { ButtonLink, Buttons } from "@/components/button";
import { PhotoTile, Tiles } from "@/components/card";
import { Hero } from "@/components/hero";
import { Hours } from "@/components/hours";
import { ListingCards } from "@/components/listing-card";
import { MapFrame } from "@/components/map-frame";
import { Page } from "@/components/page";
import { Section } from "@/components/section";
import { Title } from "@/components/title";
import { YardSign } from "@/components/yard-sign";
import { LISTINGS, summaryOf } from "@/data/listings";
import { business } from "@/lib/detrich-real-estate";
import { filtersHref } from "@/lib/filters";
import { count } from "@/lib/format";
import { CALL, DIRECTIONS, OFFICE_MAP, TOWN_LINE } from "@/lib/links";
import { KINDS, photoOf } from "@/lib/listing";

export default function Home() {
  return (
    <Page>
      <Hero
        hand="Northern Michigan real estate"
        title={
          <>
            Land, cabins &amp; country homes <em>around Mio.</em>
          </>
        }
        intro="Homes, cabins and land, listed from our office on Morenci Avenue in Mio."
        side={<YardSign />}
      >
        <Buttons>
          <ButtonLink href="/listings">See the listings</ButtonLink>
          <ButtonLink line href="/sellers">
            List with us
          </ButtonLink>
        </Buttons>
      </Hero>

      <Section tone="stone">
        <Title
          side={
            <ButtonLink line small href="/listings">
              All {LISTINGS.length} listings
            </ButtonLink>
          }
        >
          Featured listings
        </Title>
        <ListingCards listings={LISTINGS.filter((l) => l.featured).map(summaryOf)} />
      </Section>

      <Section>
        <Title>What are you looking for?</Title>
        <Tiles>
          {KINDS.map(({ key, label }) => {
            const listings = LISTINGS.filter((l) => l.kind === key);
            // One that isn't featured above, so no photo shows twice.
            const shown = listings.find((l) => !l.featured) ?? listings[0];
            return (
              shown && (
                <li key={key}>
                  <PhotoTile href={filtersHref({ kind: key })} photo={photoOf(shown)} title={label}>
                    {count(listings.length, "listing")}
                  </PhotoTile>
                </li>
              )
            );
          })}
        </Tiles>
      </Section>

      <Section tone="ink">
        <Title
          intro="Talk to the office on Morenci Avenue. Right now we have homes, cabins, land and businesses listed across Oscoda, Alcona, Montmorency and Crawford counties."
          side={
            <Buttons>
              <ButtonLink href="/sellers">List with us</ButtonLink>
              <ButtonLink line href={CALL}>
                Call the office
              </ButtonLink>
            </Buttons>
          }
        >
          Thinking of selling?
        </Title>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <Title intro={TOWN_LINE}>{business.address.street}</Title>
            <Hours />
            <div className="mt-8">
              <Buttons>
                <ButtonLink href={DIRECTIONS}>Directions</ButtonLink>
                <ButtonLink line href={CALL}>
                  {business.phone}
                </ButtonLink>
              </Buttons>
            </div>
          </div>
          <MapFrame title={`Map to ${business.name}`} src={OFFICE_MAP} />
        </div>
      </Section>
    </Page>
  );
}
