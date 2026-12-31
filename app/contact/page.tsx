import type { Metadata } from "next";
import { Anchor, ButtonLink } from "@/components/button";
import { Card } from "@/components/card";
import { Hours } from "@/components/hours";
import { MapFrame } from "@/components/map-frame";
import { Office } from "@/components/office";
import { ContactForm } from "@/components/office-forms";
import { Page } from "@/components/page";
import { Section } from "@/components/section";
import { PageTitle, SideTitle, Title } from "@/components/title";
import { business } from "@/lib/detrich-real-estate";
import { CALL, DIRECTIONS, OFFICE_MAP, WRITE } from "@/lib/links";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, write or stop by the Detrich Real Estate office at 607 S. Morenci Avenue in Mio, Michigan.",
};

export default function Contact() {
  return (
    <Page>
      <Section>
        <PageTitle>Contact us</PageTitle>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="grid content-start gap-8">
            <div>
              <h2 className="label">Office</h2>
              <Office />
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="label">Phone</h2>
                <Anchor href={CALL} className="link">
                  {business.phone}
                </Anchor>
                <p className="quiet">
                  {business.agent.name}, {business.agent.title}
                </p>
              </div>
              <div>
                <h2 className="label">Email</h2>
                <Anchor href={WRITE} className="link">
                  {business.email}
                </Anchor>
              </div>
            </div>
            <div>
              <h2 className="label">Hours</h2>
              <Hours />
            </div>
          </div>
          <div>
            <SideTitle>Send a message</SideTitle>
            <Card>
              <ContactForm />
            </Card>
          </div>
        </div>
      </Section>

      <Section tone="stone">
        <Title
          side={
            <ButtonLink line small href={DIRECTIONS}>
              Open in Google Maps
            </ButtonLink>
          }
        >
          Directions
        </Title>
        <MapFrame wide title={`Map to ${business.name}`} src={OFFICE_MAP} />
      </Section>
    </Page>
  );
}
