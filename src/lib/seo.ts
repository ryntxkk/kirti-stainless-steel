import type { Metadata } from "next";
import type { Settings } from "./types";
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
  const brandedTitle = title.replace(/\s*\|\s*Kirti Stainless Steel\s*$/i, "") + " | Kirti Stainless Steel";
  return {
    title: { absolute: brandedTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: brandedTitle,
      description,
      url: siteUrl + path,
      type: "website",
      locale: "en_IN",
      siteName: "Kirti Stainless Steel",
      images: [{ url: siteUrl + "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      images: [siteUrl + "/opengraph-image"],
    },
  };
}

export function businessSchema(s: Settings) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": siteUrl + "/#business",
    name: s.businessName,
    url: siteUrl,
    ...(s.phone ? { telephone: s.phone } : {}),
    ...(s.email ? { email: s.email } : {}),
    sameAs: [s.facebookUrl, s.instagramUrl].filter(Boolean),
    ...(s.showShopDetails && s.address ? { address: s.address } : {}),
    ...(s.showShopDetails && s.mapUrl ? { hasMap: s.mapUrl } : {}),
  };
}
