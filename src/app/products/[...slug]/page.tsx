import { categoryPhotos, shopVideos } from "@/lib/shop-media";
import { VideoShowcase } from "@/components/VideoShowcase";
import { referenceImage } from "@/lib/category-art";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import {
  PageHeading,
  Breadcrumbs,
  JsonLd,
} from "@/components/Common";
import { CategoryCard, ProductCard } from "@/components/Cards";
import { ProductGallery } from "@/components/ProductGallery";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SocialEmbed } from "@/components/SocialEmbed";
import { getContent } from "@/lib/content";
import {
  categoryPath,
  productPath,
  descendants,
  whatsappLink,
} from "@/lib/catalog";
import { meta, siteUrl } from "@/lib/seo";
import type { Category } from "@/lib/types";
export const revalidate = 60;
export async function generateStaticParams() {
  const { categories, products } = await getContent();
  return [
    ...categories.map((c) => categoryPath(c, categories)),
    ...products.map((p) => productPath(p, categories)),
  ].map((path) => ({ slug: path.replace("/products/", "").split("/") }));
}
type Props = { params: Promise<{ slug: string[] }> };
async function resolve(params: Props["params"]) {
  const { slug } = await params;
  const content = await getContent();
  const path = "/products/" + slug.join("/");
  return {
    ...content,
    path,
    category: content.categories.find(
      (c) => categoryPath(c, content.categories) === path,
    ),
    product: content.products.find(
      (p) => productPath(p, content.categories) === path,
    ),
  };
}
export async function generateMetadata({ params }: Props) {
  const { category, product, path } = await resolve(params);
  const item = category || product;
  if (!item) return { title: "Not found" };
  return meta(
    item.seoTitle || item.title + " in Patna",
    item.seoDescription ||
      item.description?.slice(0, 160) ||
      "Explore " + item.title + " at Kirti Stainless Steel in Patna.",
    path,
  );
}
export default async function CatalogPage({ params }: Props) {
  const {
    category: c,
    product: p,
    path,
    categories,
    products,
    settings: s,
    unavailable,
  } = await resolve(params);
  // A temporary read failure cannot prove that a custom Sanity URL is gone.
  if (!c && !p && unavailable) throw new Error("Catalogue temporarily unavailable");
  if (!c && !p) notFound();
  const current = c || categories.find((x) => x._id === p!.categoryId);
  const chain: Category[] = [];
  let cursor = current;
  const seen = new Set<string>();
  while (cursor && !seen.has(cursor._id)) {
    chain.unshift(cursor);
    seen.add(cursor._id);
    cursor = categories.find((x) => x._id === cursor!.parentId);
  }
  const crumbs = [
    { label: "Products", href: "/products" },
    ...chain.map((x) => ({
      label: x.title,
      href: c
        ? x._id === c._id
          ? undefined
          : categoryPath(x, categories)
        : categoryPath(x, categories),
    })),
    ...(p ? [{ label: p.title, href: undefined }] : []),
  ];
  const branch = c ? descendants(c._id, categories) : new Set<string>();
  const collectionProducts = products.filter(item => branch.has(item.categoryId));
  const photos = c ? (c.image ? [c.image] : categoryPhotos(c.slug)) : [];
  const videos = c ? shopVideos.filter(v => v.categories.includes(c.slug)) : [];
  const example = c ? c.image || referenceImage(c) : undefined;
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ label: "Home", href: "/" }, ...crumbs].map((x, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: x.label,
      item: siteUrl + (x.href || path),
    })),
  };
  return (
    <Shell>
      <main id="main" className="container page-content">
        <Breadcrumbs items={crumbs} />
        {c ? (
          <>
            <PageHeading
              eyebrow="OUR COLLECTION"
              title={c.title}
              description={c.description}
            />
            {photos.length > 0 && !categories.some(x => x.parentId === c._id) && <div className="category-photo-gallery"><ProductGallery images={photos} /><p className="form-note">Explore these designs with our team. Confirm material, dimensions and availability when enquiring.</p></div>}
            {!photos.length && example && !categories.some(x => x.parentId === c._id) && (
              <figure className="catalogue-reference">
                <ProductGallery images={[example]} sizes="(max-width:700px) 92vw, 640px" />
              </figure>
            )}
            {categories.some((x) => x.parentId === c._id) && (
              <div className="category-grid three section">
                {categories
                  .filter((x) => x.parentId === c._id)
                  .map((x, i) => (
                    <CategoryCard
                      key={x._id}
                      category={x}
                      categories={categories}
                      index={i}
                    />
                  ))}
              </div>
            )}
            {collectionProducts.length > 0 && <section className="section">
              <h2>Products in this collection</h2>
              <div className="category-grid three">{collectionProducts.map(item => <ProductCard key={item._id} product={item} categories={categories} />)}</div>
            </section>}
            {videos.length > 0 && <VideoShowcase videos={videos} />}
            <EnquiryForm product={c.title} whatsapp={s.whatsapp} />
          </>
        ) : p ? (
          <>
            <div className="product-layout section">
              <ProductGallery images={p.images} />
              <div className="product-info">
                <p className="eyebrow">{current?.title || "OUR COLLECTION"}</p>
                <h1>{p.title}</h1>
                <p>{p.description}</p>
                {p.specifications?.length > 0 && (
                  <table className="spec-table">
                    <caption className="eyebrow" style={{ textAlign: "left" }}>
                      Product specifications
                    </caption>
                    <tbody>
                      {p.specifications.map((x, i) => (
                        <tr key={i}>
                          <th scope="row">{x.label}</th>
                          <td>{x.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                <a
                  className="button"
                  href={
                    whatsappLink(
                      s.whatsapp,
                      "Hello Kirti Stainless Steel, I would like a quote for " +
                        p.title +
                        ". " +
                        siteUrl +
                        path,
                    ) || "#enquiry"
                  }
                >
                  {s.whatsapp ? "Enquire on WhatsApp" : "Get a quote"} →
                </a>
                {p.videoUrl && <SocialEmbed url={p.videoUrl} />}
              </div>
            </div>
            <section id="enquiry" className="section">
              <EnquiryForm product={p.title} whatsapp={s.whatsapp} />
            </section>
            {products.some(
              (x) => x.categoryId === p.categoryId && x._id !== p._id,
            ) && (
              <section>
                <h2>Related products</h2>
                <div className="category-grid three">
                  {products
                    .filter(
                      (x) => x.categoryId === p.categoryId && x._id !== p._id,
                    )
                    .slice(0, 3)
                    .map((x) => (
                      <ProductCard
                        key={x._id}
                        product={x}
                        categories={categories}
                      />
                    ))}
                </div>
              </section>
            )}
            <JsonLd
              data={{
                "@context": "https://schema.org",
                "@type": "Product",
                name: p.title,
                description: p.description,
                image: p.images?.map((x) => x.url),
                url: siteUrl + path,
                brand: { "@type": "Brand", name: s.businessName },
                additionalProperty: p.specifications?.map((x) => ({
                  "@type": "PropertyValue",
                  name: x.label,
                  value: x.value,
                })),
              }}
            />
          </>
        ) : null}
        <JsonLd data={breadcrumbData} />
      </main>
    </Shell>
  );
}
