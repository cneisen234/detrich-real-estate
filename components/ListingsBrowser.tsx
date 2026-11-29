"use client";

import { useSearchParams } from "next/navigation";
import ListingsView from "@/components/ListingsView";
import { parseFilters, type ListingSummary } from "@/lib/listing-utils";

// Reads the filters from the URL in the browser. The page is prerendered with
// every listing showing (the Suspense fallback); this takes over once loaded.
export default function ListingsBrowser({ listings }: { listings: ListingSummary[] }) {
  const params = useSearchParams();
  return <ListingsView listings={listings} filters={parseFilters((name) => params.get(name))} />;
}
