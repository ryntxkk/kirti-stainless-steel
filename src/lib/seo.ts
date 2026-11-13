import type { Metadata } from "next";
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");
export const isLive =
  siteUrl.startsWith("https://") &&
  !siteUrl.includes("localhost") &&
  !["deploy-preview", "branch-deploy"].includes(process.env.CONTEXT || "");
export function meta(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: siteUrl + path,
      type: "website",
      locale: "en_IN",
      siteName: "Kirti Stainless Steel",
      images: [{ url: siteUrl + "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteUrl + "/opengraph-image"],
    },
  };
}
