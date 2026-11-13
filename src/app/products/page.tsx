import { Shell } from "@/components/Shell";
import { PageHeading, Breadcrumbs } from "@/components/Common";
import { CategoryCard } from "@/components/Cards";
import { getContent } from "@/lib/content";
import { meta } from "@/lib/seo";
import Link from "@/components/Link";
export const revalidate = 60;
export const metadata = meta(
  "Steel Products & Categories in Patna",
  "Explore railings, balusters, master pillars, pipes, fittings, gates, furniture and hardware. Request a quotation from Kirti Stainless Steel.",
  "/products",
);
export default async function Products() {
  const { categories } = await getContent();
  return (
    <Shell>
      <main id="main" className="container page-content">
        <Breadcrumbs items={[{ label: "Products" }]} />
        <PageHeading
          eyebrow="THE COLLECTION"
          title="Find your next building block."
          description="From the structure to the finishing touch. Explore our categories and tell us what your project needs."
        />
        <Link className="text-link" href="/search">
          Search by product or category →
        </Link>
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
      </main>
    </Shell>
  );
}
