"use client";

import { useEffect, useTransition } from "react";
import { Button } from "@/components/button";
import { Page } from "@/components/page";
import { Section } from "@/components/section";
import { PageTitle } from "@/components/title";

export default function PageError({ error, retry }: { error: unknown; retry: () => void }) {
  const [trying, start] = useTransition();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Page>
      <Section>
        <PageTitle intro="Please try again in a moment.">
          This page <em>didn’t load.</em>
        </PageTitle>
        <Button off={trying} onClick={() => start(retry)}>
          {trying ? "Trying…" : "Try again"}
        </Button>
      </Section>
    </Page>
  );
}
