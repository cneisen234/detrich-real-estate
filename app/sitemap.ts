import type { MetadataRoute } from "next";
import { LISTINGS } from "@/data/listings";
import { business } from "@/lib/detrich-real-estate";
import { pageOf } from "@/lib/listing";
import { PAGES } from "@/lib/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES.map((p) => p.href), ...LISTINGS.map(pageOf)].map((page) => ({ url: new URL(page, business.url).href }));
}
