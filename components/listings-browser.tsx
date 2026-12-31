"use client";

import { useSearchParams } from "next/navigation";
import { readFilters } from "@/lib/filters";
import type { ListingSummary } from "@/lib/listing";
import { ListingsView } from "./listings-view";

/** The listings by the filters in the page's address, which only the browser knows. */
export function ListingsBrowser({ listings }: { listings: ListingSummary[] }) {
  const asked = useSearchParams();
  return <ListingsView listings={listings} filters={readFilters((name) => asked.get(name))} />;
}
