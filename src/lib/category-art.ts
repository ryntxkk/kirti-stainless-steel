import { categoryPhotos } from "./shop-media";
import catalogueImages from "./catalogue-images.json";
import type { Category } from "./types";
// AI-generated category illustrations; owner-uploaded photographs take precedence.
export const categoryArt: Record<string, { url: string; alt: string }> = {
  "railings-and-balcony": { url: "/images/categories/railing.webp", alt: "Illustrative stainless steel railing with horizontal rails and glass panels" },
  "balusters-and-master-pillars": { url: "/images/categories/pillars.webp", alt: "Illustrative polished steel balusters and a square pillar with a wood inset" },
  "pipes-tubes-and-raw-stock": { url: "/images/categories/pipes.webp", alt: "Illustrative stainless steel round and square tubes with raw metal stock" },
  "railing-accessories-and-fittings": { url: "/images/categories/fittings.webp", alt: "Illustrative stainless steel pipe bends, finial and glass fittings" },
  "gates-doors-and-windows": { url: "/images/categories/gates.webp", alt: "Illustrative stainless steel double gate with vertical bars" },
  "furniture-and-home-decor": { url: "/images/categories/furniture.webp", alt: "Illustrative steel framed table and chairs with wooden surfaces" },
  "fasteners-and-hardware": { url: "/images/categories/hardware.webp", alt: "Illustrative stainless steel bolts, nuts, washers and hinge" },
};

const imageIds = new Set(catalogueImages);
export function referenceImage(category: Category) {
  const real = categoryPhotos(category.slug)[0];
  if (real) return real;
  if (!category.parentId) return categoryArt[category.slug];
  if (imageIds.has(category._id)) return { url: "/images/catalog/" + category._id + ".webp", alt: category.title + " reference design" };
}
