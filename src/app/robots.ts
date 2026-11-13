import type { MetadataRoute } from "next";
import { isLive, siteUrl } from "@/lib/seo";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: isLive
      ? {
          userAgent: "*",
          allow: "/",
          disallow: ["/studio", "/quick-post", "/api/", "/search"],
        }
      : { userAgent: "*", disallow: "/" },
    sitemap: siteUrl + "/sitemap.xml",
  };
}
