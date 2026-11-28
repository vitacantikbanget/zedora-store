import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/data/products";
import { STORE_SETTINGS } from "@/lib/data/store-settings";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${STORE_SETTINGS.siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${STORE_SETTINGS.siteUrl}/shop`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${STORE_SETTINGS.siteUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${STORE_SETTINGS.siteUrl}/order`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${STORE_SETTINGS.siteUrl}/legal/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${STORE_SETTINGS.siteUrl}/legal/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${STORE_SETTINGS.siteUrl}/legal/refund`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `${STORE_SETTINGS.siteUrl}/shop/${product.slug}`,
    lastModified: product.created_at,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...productRoutes];
}
