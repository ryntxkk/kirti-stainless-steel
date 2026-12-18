import type { MetadataRoute } from "next";
import { getContentWithUpdates } from "@/lib/content";
import { categoryPath, productPath } from "@/lib/catalog";
import { visibleShopUpdates } from "@/lib/update-utils";
import { siteUrl } from "@/lib/seo";
export const revalidate = 60;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { categories, products, updates } = await getContentWithUpdates();
  return [
    ...[
      "/",
      "/products",
      "/updates",
      "/gallery",
      "/about",
      "/contact",
      "/faq",
      "/privacy-policy",
    ].map((p) => ({
      url: siteUrl + p,
      changeFrequency: "weekly" as const,
      priority: p === "/" ? 1 : 0.7,
    })),
    ...categories.map((c) => ({
      url: siteUrl + categoryPath(c, categories),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...products.map((p) => ({
      url: siteUrl + productPath(p, categories),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...visibleShopUpdates(updates).map((u) => ({
      url: siteUrl + "/updates/" + u.slug,
      lastModified: new Date(u.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
