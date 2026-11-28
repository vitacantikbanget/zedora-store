import type { MetadataRoute } from "next";
import { STORE_SETTINGS } from "@/lib/data/store-settings";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${STORE_SETTINGS.siteUrl}/sitemap.xml`,
  };
}
