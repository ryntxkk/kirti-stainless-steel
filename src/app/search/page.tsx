import { Shell } from "@/components/Shell";
import { PageHeading, EmptyState } from "@/components/Common";
import { CategoryCard, ProductCard } from "@/components/Cards";
import { getContent } from "@/lib/content";
import { searchCatalog } from "@/lib/search";
import Link from "@/components/Link";
import { meta } from "@/lib/seo";
export const metadata = {
  ...meta(
    "Search Steel Products",
    "Find stainless steel products and categories at Kirti Stainless Steel, Patna.",
    "/search",
  ),
  robots: { index: false, follow: true },
};
export default async function Search({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const input = await searchParams;
  const q = typeof input.q === "string" ? input.q.trim().slice(0, 100) : "";
  const selected = typeof input.category === "string" ? input.category : "";
  const { categories, products } = await getContent();
  const { products: matches, categories: found, suggestion } = searchCatalog(q, categories, products, selected);
  return (
    <Shell>
      <main id="main" className="container page-content">
        <PageHeading
          eyebrow="FIND YOUR FIT"
          title="What are you looking for?"
          description="Type a product name in English, Hindi or Hinglish. We can help with spelling too."
        />
        <form action="/search" className="search-form">
          <div className="field">
            <label htmlFor="q">Product or category</label>
            <input
              id="q"
              name="q"
              type="search"
              defaultValue={q}
              placeholder="Try baluster, balaster, रेलिंग, पाइप…"
              maxLength={100}
            />
          </div>
          <div className="field">
            <label htmlFor="category">Filter by category</label>
            <select id="category" name="category" defaultValue={selected}>
              <option value="">All categories</option>
              {categories
                .filter((c) => !c.parentId)
                .map((c) => (
                  <option value={c._id} key={c._id}>
                    {c.title}
                  </option>
                ))}
            </select>
          </div>
          <button className="button">Search →</button>
        </form>
        {suggestion && (
          <aside className="search-suggestion" aria-live="polite">
            <span className="search-suggestion-icon" aria-hidden="true">↗</span>
            <div>
              <p>Did you mean <Link href={"/search?" + new URLSearchParams({ q: suggestion, ...(selected ? { category: selected } : {}) }).toString()}>{suggestion}</Link>?</p>
              <span>Showing matching results below.</span>
            </div>
          </aside>
        )}
        {q || selected ? (
          <>
            <p>
              {matches.length} products · {found.length} categories
            </p>
            {matches.length > 0 && (
              <section className="section">
                <h2>Products</h2>
                <div className="category-grid three">
                  {matches.map((p) => (
                    <ProductCard
                      key={p._id}
                      product={p}
                      categories={categories}
                    />
                  ))}
                </div>
              </section>
            )}
            {found.length > 0 && (
              <section>
                <h2>Matching categories</h2>
                <div className="category-grid three">
                  {found.map((c, i) => (
                    <CategoryCard
                      key={c._id}
                      category={c}
                      categories={categories}
                      index={i}
                    />
                  ))}
                </div>
              </section>
            )}
            {!matches.length && !found.length && (
              <EmptyState
                title="No matching results yet."
                text="Try a shorter name or tell us what you need. We can discuss your requirement directly."
              />
            )}
          </>
        ) : (
          <div className="category-grid three">
            {categories
              .filter((c) => !c.parentId)
              .map((c, i) => (
                <CategoryCard
                  key={c._id}
                  category={c}
                  categories={categories}
                  index={i}
                />
              ))}
          </div>
        )}
      </main>
    </Shell>
  );
}
