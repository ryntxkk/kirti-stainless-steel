import { getFacebookUpdates } from "./facebook";
import { mergeUpdates } from "./update-utils";
import "server-only";
import { cache } from "react";
import seeds from "@/data/categories.json";
import type { Content, Settings } from "./types";
export const defaults: Settings = {
  businessName: "Kirti Stainless Steel",
  tagline: "FABRICATION · TRADING · WHOLESALE",
  heroTitle: "Strong foundations.\nRefined details.",
  heroDescription:
    "From a statement railing to the smallest fitting. Explore stainless steel for your home, your work and everything you build.",
  phone: "+91 8252499111",
  whatsapp: "918252499111",
  instagramUrl: "https://www.instagram.com/kirtistainlesssteel9",
  facebookUrl: "https://www.facebook.com/kirti.stainless.steel",
  showShopDetails: true,
  address: "New Millat Colony, Tamtam, Phulwari Sharif, Patna, Bihar 800002",
  about:
    "Kirti Stainless Steel is a stainless steel fabrication, trading and wholesale business in Phulwarisharif, Patna, Bihar. Explore our product categories and share your requirements with us.",
  whyChooseUs: [
    {
      title: "A complete selection",
      text: "Explore railings, raw stock, fittings, furniture and hardware in one place.",
    },
    {
      title: "Details that matter",
      text: "Discuss the size, grade and finish suited to your requirement.",
    },
    {
      title: "Made for your project",
      text: "Share your design and measurements for fabrication enquiries.",
    },
    {
      title: "A direct conversation",
      text: "Speak with our team about products, availability and quotations.",
    },
  ],
};
const fallback: Content = {
  settings: defaults,
  categories: seeds,
  products: [],
  updates: [],
  gallery: [],
  faqs: [
    {
      _id: "q1",
      question: "How do I request a quotation?",
      answer:
        "Choose a product or category and send your requirements using the enquiry form or WhatsApp. Include the size, grade, quantity and finish where possible.",
    },
    {
      _id: "q2",
      question: "Can I enquire about a custom design?",
      answer:
        "Yes. Share your design, measurements and intended use so our team can discuss your fabrication requirement.",
    },
    {
      _id: "q3",
      question: "Where is Kirti Stainless Steel based?",
      answer:
        "We are based in Phulwarisharif, Patna, Bihar. Please contact us to confirm visit details before travelling.",
    },
  ],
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
const getCmsContent = cache(async (): Promise<Content> => {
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
    return {
      ...fallback,
      categories: [],
      faqs: [],
      configured: true,
      unavailable: true,
    };
  }
});

export const getContent = cache(async (): Promise<Content> => {
  const [content, facebook] = await Promise.all([getCmsContent(), getFacebookUpdates()]);
  return {...content, updates: mergeUpdates(facebook, content.updates)};
});
