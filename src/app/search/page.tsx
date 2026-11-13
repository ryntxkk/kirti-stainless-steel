import { Shell } from "@/components/Shell";
import { PageHeading, EmptyState } from "@/components/Common";
import { ProductCard } from "@/components/Cards";
import { getContent } from "@/lib/content";
import { searchCatalog } from "@/lib/search";
import Link from "@/components/Link";
import { meta } from "@/lib/seo";
export const metadata = {
  ...meta("Search Steel Products", "Find stainless steel products at Kirti Stainless Steel, Patna.", "/search"),
  robots: { index: false, follow: true },
};
export default async function Search({ searchParams }: {
  searchParams: Promise<{ q?: string }>;
}) {
  const input = await searchParams;
  const q = typeof input.q === "string" ? input.q.trim().slice(0, 100) : "";
  const { categories, products } = await getContent();
  const { products: matches, suggestion } = searchCatalog(q, categories, products);
  return (
    <Shell>
      <main id="main" className="container page-content">
        <PageHeading eyebrow="FIND YOUR FIT" title="What are you looking for?"
          description="Search for a product in English, Hindi or Hinglish." />
        <form action="/search" className="search-form product-search-form">
          <div className="field">
            <label htmlFor="q">Product name</label>
            <input id="q" name="q" type="search" defaultValue={q}
              placeholder="Search products…" maxLength={100} />
          </div>
          <button className="button">Search →</button>
        </form>
        {suggestion && (
          <p className="search-correction" aria-live="polite">
            Did you mean:{" "}
            <Link href={"/search?" + new URLSearchParams({ q: suggestion }).toString()}>{suggestion}</Link>?
          </p>
        )}
        {q ? (
          <>
            {matches.length > 0 ? (
              <section aria-label="Matching products">
                <p className="search-count">{matches.length} {matches.length === 1 ? "product" : "products"} found</p>
                <div className="category-grid three">
                  {matches.map(p => <ProductCard key={p._id} product={p} categories={categories} />)}
                </div>
              </section>
            ) : (
              <EmptyState title="No matching products yet."
                text={products.length
                  ? "Try another product name or contact us with your requirement."
                  : "Product photos and details are being added. Contact us to enquire about what you need."} />
            )}
          </>
        ) : <p className="search-start">Enter a product name above to see matching products here.</p>}
      </main>
    </Shell>
  );
}
