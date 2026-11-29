import type { MetadataRoute } from "next";
import { detrich } from "@/lib/detrich";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${detrich.siteUrl}/sitemap.xml`,
  };
}
