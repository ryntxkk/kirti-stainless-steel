import type { MetadataRoute } from "next";
import { isLive, siteUrl } from "@/lib/seo";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: isLive
      ? {
          userAgent: "*",
          allow: "/",
          // Login/search pages declare noindex. Crawlers must fetch the public
          // page shell to read that directive; authentication still protects data.
          disallow: ["/api/"],
        }
      : { userAgent: "*", disallow: "/" },
    sitemap: siteUrl + "/sitemap.xml",
  };
}
