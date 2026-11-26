import type { MetadataRoute } from "next";
import { activeProducts } from "@/data/products";
import { siteConfig } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const productUrls: MetadataRoute.Sitemap = activeProducts.map((p) => ({
    url: `${siteConfig.url}/product/${p.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: p.featured ? 0.9 : 0.8,
  }));

  return [
    {
      url: siteConfig.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/research`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...productUrls,
  ];
}
