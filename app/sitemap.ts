// Every public page, including each listing, so search engines (and Pilot Light,
// if this site is connected later: docs/site-conventions.md §6) find them all.

import type { MetadataRoute } from "next";
import { detrich } from "@/lib/detrich";
import { allListings } from "@/lib/listings";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/listings", "/buyers", "/sellers", "/about", "/contact"];
  const listings = allListings.map((l) => `/listings/${l.slug}`);
  return [...pages, ...listings].map((path) => ({ url: `${detrich.siteUrl}${path}` }));
}
