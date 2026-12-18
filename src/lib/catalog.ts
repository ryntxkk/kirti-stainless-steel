import type { Category, Product } from "./types";
type CategoryRoute = Pick<Category, "_id" | "parentId" | "slug">;
export function categoryPath(
  category: CategoryRoute,
  categories: CategoryRoute[],
): string {
  const parts = [category.slug],
    seen = new Set([category._id]);
  let parent = category.parentId;
  while (parent) {
    if (seen.has(parent)) break;
    seen.add(parent);
    const c = categories.find((x) => x._id === parent);
    if (!c) break;
    parts.unshift(c.slug);
    parent = c.parentId;
  }
  return "/products/" + parts.join("/");
}
export function productPath(product: Product, categories: Category[]) {
  const c = categories.find((x) => x._id === product.categoryId);
  return c
    ? categoryPath(c, categories) + "/" + product.slug
    : "/products/" + product.slug;
}
export function descendants(id: string, categories: Category[]): Set<string> {
  const result = new Set([id]);
  let change = true;
  while (change) {
    change = false;
    for (const c of categories) {
      if (c.parentId && result.has(c.parentId) && !result.has(c._id)) {
        result.add(c._id);
        change = true;
      }
    }
  }
  return result;
}
export function phoneLink(phone?: string) {
  return phone ? "tel:" + phone.replace(/[^+\d]/g, "") : null;
}
export function whatsappLink(
  phone?: string,
  message = "Hello Kirti Stainless Steel, I would like to enquire about your products.",
) {
  const n = phone?.replace(/\D/g, "");
  return n
    ? "https://wa.me/" + n + "?text=" + encodeURIComponent(message)
    : null;
}
export function externalLink(value?: string) {
  try {
    const u = new URL(value || "");
    return u.protocol === "https:" ? u.href : null;
  } catch {
    return null;
  }
}
