import defaultSettings from "@/data/site-settings.json";
import { getFacebookUpdates } from "./facebook";
import { mergeUpdates } from "./update-utils";
import "server-only";
import { cache } from "react";
import seeds from "@/data/categories.json";
import fallbackFaqs from "@/data/faqs.json";
import type { Content, Settings } from "./types";
export const defaults: Settings = defaultSettings;
const fallback: Content = {
  settings: defaults,
  categories: seeds,
  products: [],
  updates: [],
  gallery: [],
  faqs: fallbackFaqs,
  configured: false,
};
const photo = '{ "url":asset->url, alt }';
const query = `{
"settings":*[_type=="siteSettings" && _id=="siteSettings"][0]{...,heroImage${photo}},
"categories":*[_type=="category"]|order(order asc,title asc){_id,title,"slug":slug.current,"parentId":parent._ref,description,order,art,image${photo},seoTitle,seoDescription},
"products":*[_type=="product"]|order(title asc){_id,title,"slug":slug.current,"categoryId":category._ref,description,images[]${photo},specifications,videoUrl,featured,seoTitle,seoDescription},
"updates":*[_type=="update" && publishedAt<=now()]|order(publishedAt desc){_id,title,"slug":coalesce(slug.current,_id),caption,link,mediaType,image${photo},publishedAt},
"gallery":*[_type=="galleryItem"]|order(order asc){_id,title,description,image${photo}},
"faqs":*[_type=="faq"]|order(order asc){_id,question,answer}
}`;
export const getContent = cache(async (): Promise<Content> => {
  const project = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  if (!project) return fallback;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
  try {
    const url = new URL(
      `https://${project}.api.sanity.io/v2026-01-01/data/query/${dataset}`,
    );
    url.searchParams.set("query", query);
    url.searchParams.set("perspective", "published");
    const res = await fetch(url, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw Error("Content unavailable");
    const { result } = await res.json();
    return {
      ...result,
      settings: { ...defaults, ...result.settings },
      configured: true,
    };
  } catch {
    // Keep the approved local catalogue and FAQs reachable during a CMS outage.
    // A successful CMS result (including an intentionally empty list) always wins.
    return { ...fallback, configured: true, unavailable: true };
  }
});

// Only pages showing updates should wait for the external Page API.
export const getContentWithUpdates = cache(async () => {
  const [content, facebook] = await Promise.all([getContent(), getFacebookUpdates()]);
  return {
    ...content,
    rawUpdates: [...(facebook ?? []), ...content.updates],
    updates: mergeUpdates(facebook ?? [], content.updates),
    updatesUnavailable: facebook === null || !!content.unavailable,
  };
});
