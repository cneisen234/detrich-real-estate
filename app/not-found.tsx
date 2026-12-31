import type { Metadata } from "next";
import { ButtonLink, Buttons } from "@/components/button";
import { Page } from "@/components/page";
import { Section } from "@/components/section";
import { PageTitle } from "@/components/title";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Page>
      <Section>
        <PageTitle intro="It may have moved, or the listing may no longer be for sale. Try the listings, or head home.">
          That page <em>isn’t here.</em>
        </PageTitle>
        <Buttons>
          <ButtonLink href="/listings">See the listings</ButtonLink>
          <ButtonLink line href="/">
            Home
          </ButtonLink>
        </Buttons>
      </Section>
    </Page>
  );
}
