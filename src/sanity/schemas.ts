import { defineField, defineType } from "sanity";
import { socialUrl } from "@/lib/social";
const image = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Image description (alt text)",
        type: "string",
        description:
          "Describe what is visible, for visitors using screen readers. Required.",
        validation: (r) => r.required().min(5).max(180),
      }),
    ],
  });
const slug = defineField({
  name: "slug",
  title: "URL name",
  type: "slug",
  description:
    "Click Generate. Keep it short; changing it changes the public link.",
  options: {
    source: "title",
    maxLength: 80,
    isUnique: async (value, context) => {
      const d = context.document;
      if (!d) return true;
      const id = d._id.replace(/^drafts\./, "");
      const parent =
        (d.parent as { _ref?: string })?._ref ||
        (d.category as { _ref?: string })?._ref ||
        null;
      const query =
        'count(*[_type in ["category","product"] && !(_id in [$id,$draft]) && slug.current==$slug && coalesce(parent._ref,category._ref)==$parent]) == 0';
      return context
        .getClient({ apiVersion: "2026-01-01" })
        .fetch(query, { id, draft: "drafts." + id, slug: value, parent });
    },
  },
  validation: (r) => r.required(),
});
const title = defineField({
  name: "title",
  title: "Title",
  type: "string",
  validation: (r) => r.required().max(120),
});
const order = defineField({
  name: "order",
  title: "Display order",
  type: "number",
  initialValue: 0,
  description: "Smaller numbers appear first.",
});
const seo = [
  defineField({
    name: "seoTitle",
    title: "Search title (optional)",
    type: "string",
    description: "Leave empty to use the item name + in Patna.",
    validation: (r) => r.max(70),
  }),
  defineField({
    name: "seoDescription",
    title: "Search description (optional)",
    type: "text",
    rows: 2,
    description: "A natural, accurate summary; no keyword stuffing.",
    validation: (r) => r.max(180),
  }),
];
const https = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "url",
    validation: (r) => r.uri({ scheme: ["https"] }),
  });
export const schemaTypes = [
  defineType({
    name: "siteSettings",
    title: "Shop Settings",
    type: "document",
    fields: [
      defineField({
        name: "businessName",
        title: "Business name",
        type: "string",
        initialValue: "Kirti Stainless Steel",
        validation: (r) => r.required(),
      }),
      defineField({
        name: "tagline",
        title: "Hero small heading",
        type: "string",
        initialValue: "FABRICATION · TRADING · WHOLESALE",
      }),
      defineField({
        name: "heroTitle",
        title: "Home headline",
        type: "text",
        rows: 2,
        description: "Use two lines for the best layout.",
        initialValue: "Strong foundations.\nRefined details.",
        validation: (r) => r.required().max(120),
      }),
      defineField({
        name: "heroDescription",
        title: "Home introduction",
        type: "text",
        rows: 3,
        validation: (r) => r.required().max(350),
      }),
      image("heroImage", "Home hero photograph"),
      defineField({
        name: "phone",
        title: "Call number",
        type: "string",
        description:
          "Include country code, e.g. +91 followed by your 10-digit number.",
        validation: (r) =>
          r.regex(/^\+?[0-9 ()-]{7,20}$/, { name: "phone number" }),
      }),
      defineField({
        name: "whatsapp",
        title: "WhatsApp number",
        type: "string",
        description:
          "Country code + number, digits only, e.g. 91 followed by 10 digits.",
        validation: (r) =>
          r.regex(/^[1-9]\d{7,14}$/, { name: "international WhatsApp number" }),
      }),
      defineField({
        name: "email",
        title: "Enquiry / privacy contact email",
        type: "string",
        validation: (r) => r.email(),
      }),
      defineField({
        name: "showShopDetails",
        title: "Show shop address, map and hours",
        type: "boolean",
        initialValue: false,
        description: "Turn on only after confirming the details below.",
      }),
      defineField({
        name: "address",
        title: "Full shop address",
        type: "text",
        rows: 3,
      }),
      defineField({
        name: "openingHours",
        title: "Opening hours",
        type: "text",
        rows: 3,
        description: "Use clear text, including weekly closing day.",
      }),
      defineField({
        name: "mapEmbedUrl",
        title: "Google Maps embed URL",
        type: "url",
        description:
          "Maps > Share > Embed a map > Copy HTML. Paste ONLY the https URL inside src, not the HTML.",
        validation: (r) =>
          r.custom((v) => {
            if (!v) return true;
            try {
              const u = new URL(v);
              return u.protocol === "https:" &&
                ["www.google.com", "maps.google.com"].includes(u.hostname) &&
                u.pathname.startsWith("/maps")
                ? true
                : "Use a Google Maps embed URL.";
            } catch {
              return "Enter a valid URL.";
            }
          }),
      }),
      https("mapUrl", "Google Maps business link"),
      https("googleReviewUrl", "Google review link"),
      https("facebookUrl", "Facebook Business Page URL"),
      https("instagramUrl", "Instagram profile URL"),
      defineField({
        name: "about",
        title: "About the business",
        type: "text",
        description:
          "Use only confirmed facts. Do not add unsupported experience or quality claims.",
        validation: (r) => r.required(),
      }),
      defineField({
        name: "whyChooseUs",
        title: "Why choose us — four points",
        type: "array",
        of: [
          {
            type: "object",
            fields: [
              defineField({
                name: "title",
                title: "Heading",
                type: "string",
                validation: (r) => r.required(),
              }),
              defineField({
                name: "text",
                title: "Description",
                type: "text",
                rows: 2,
                validation: (r) => r.required(),
              }),
            ],
          },
        ],
        validation: (r) => r.required().length(4),
      }),
    ],
    preview: { prepare: () => ({ title: "Shop Settings" }) },
  }),
  defineType({
    name: "category",
    title: "Categories",
    type: "document",
    fields: [
      title,
      slug,
      defineField({
        name: "parent",
        title: "Parent category",
        type: "reference",
        to: [{ type: "category" }],
        description:
          "Leave empty for a main category. Select a parent for a sub-category.",
        validation: (r) =>
          r.custom(async (value, context) => {
            if (!value?._ref) return true;
            const id = context.document?._id.replace(/^drafts\./, "");
            const visited = new Set([id]);
            let next: string | undefined = value._ref;
            const client = context.getClient({ apiVersion: "2026-01-01" });
            for (let i = 0; i < 12 && next; i++) {
              if (visited.has(next.replace(/^drafts\./, "")))
                return "A category cannot be its own ancestor.";
              visited.add(next);
              next = await client.fetch("*[_id==$id][0].parent._ref", {
                id: next,
              });
            }
            return next ? "Keep the tree under 12 levels." : true;
          }),
      }),
      defineField({
        name: "description",
        title: "Category introduction",
        type: "text",
        rows: 3,
        description:
          "Write a short, unique introduction. Mention Patna naturally if relevant.",
        validation: (r) => r.required().min(30),
      }),
      image("image", "Category photo"),
      order,
      ...seo,
    ],
    preview: {
      select: { title: "title", subtitle: "parent.title", media: "image" },
    },
  }),
  defineType({
    name: "product",
    title: "Products",
    type: "document",
    fields: [
      title,
      slug,
      defineField({
        name: "category",
        title: "Category / sub-category",
        type: "reference",
        to: [{ type: "category" }],
        validation: (r) => r.required(),
      }),
      defineField({
        name: "description",
        title: "Description",
        type: "text",
        validation: (r) => r.required(),
      }),
      defineField({
        name: "images",
        title: "Product photos",
        type: "array",
        of: [image("photo", "Photo")],
        validation: (r) => r.required().min(1).max(15),
      }),
      defineField({
        name: "specifications",
        title: "Specifications",
        type: "array",
        of: [
          {
            type: "object",
            fields: [
              defineField({
                name: "label",
                title: "Specification (Size, Grade, Finish…)",
                type: "string",
                validation: (r) => r.required(),
              }),
              defineField({
                name: "value",
                title: "Value",
                type: "string",
                validation: (r) => r.required(),
              }),
            ],
          },
        ],
      }),
      defineField({
        name: "videoUrl",
        title: "Video link (optional)",
        type: "url",
        description:
          "Public YouTube, Facebook or Instagram URL. Do not upload large video files.",
        validation: (r) =>
          r.custom((v) =>
            !v || socialUrl(v, true)
              ? true
              : "Use a supported HTTPS video link.",
          ),
      }),
      defineField({
        name: "featured",
        title: "Feature on Home",
        type: "boolean",
        initialValue: false,
      }),
      ...seo,
    ],
  }),
  defineType({
    name: "update",
    title: "Shop Updates",
    type: "document",
    fields: [
      title,
      defineField({
        name: "slug",
        title: "URL name (optional)",
        type: "slug",
        options: { source: "title" },
        description: "If blank, the document ID is used.",
      }),
      defineField({
        name: "caption",
        title: "Caption / text",
        type: "text",
        validation: (r) => r.max(1500),
      }),
      defineField({
        name: "link",
        title: "Facebook / Instagram post link",
        type: "url",
        validation: (r) =>
          r.custom((v) =>
            !v || socialUrl(v)
              ? true
              : "Use a public Facebook or Instagram HTTPS link.",
          ),
      }),
      defineField({
        name: "mediaType",
        title: "Post type (optional)",
        type: "string",
        description: "Leave blank to detect the type. Choose Video for a Facebook post link that contains a video.",
        options: { list: [{ title: "Video", value: "video" }, { title: "Photo or text", value: "post" }] },
      }),
      image("image", "Photo or video cover"),
      defineField({
        name: "publishedAt",
        title: "Original post date",
        description: "Use the original Facebook/Instagram date. Home shows only the newest 3 posts from the last 24 hours; older posts remain in Updates.",
        type: "datetime",
        initialValue: () => new Date().toISOString(),
        validation: (r) => r.required(),
      }),
    ],
    orderings: [
      {
        title: "Newest first",
        name: "newest",
        by: [{ field: "publishedAt", direction: "desc" }],
      },
    ],
  }),
  defineType({
    name: "galleryItem",
    title: "Our Work / Gallery",
    type: "document",
    fields: [
      title,
      defineField({
        name: "description",
        title: "Project notes",
        type: "text",
      }),
      { ...image("image", "Project photo"), validation: (r) => r.required() },
      order,
    ],
  }),
  defineType({
    name: "faq",
    title: "FAQs",
    type: "document",
    fields: [
      defineField({
        name: "question",
        title: "Question",
        type: "string",
        validation: (r) => r.required(),
      }),
      defineField({
        name: "answer",
        title: "Answer",
        type: "text",
        validation: (r) => r.required(),
      }),
      order,
    ],
    preview: { select: { title: "question" } },
  }),
];
