import { shopPhotos } from "@/lib/shop-media";
import { VideoShowcase } from "@/components/VideoShowcase";
import { Shell } from "@/components/Shell";
import { PageHeading, Breadcrumbs, EmptyState } from "@/components/Common";
import { ProductGallery } from "@/components/ProductGallery";
import { getContent } from "@/lib/content";
import { meta } from "@/lib/seo";
export const revalidate = 60;
export const metadata = meta(
  "Our Work — Stainless Steel Gallery",
  "Explore project photographs and fabrication details from Kirti Stainless Steel in Patna.",
  "/gallery",
);
export default async function Gallery() {
  const { gallery } = await getContent();
  return (
    <Shell>
      <main id="main" className="container page-content">
        <Breadcrumbs items={[{ label: "Our Work" }]} />
        <PageHeading
          eyebrow="THE DETAILS, UP CLOSE"
          title="Our shop. Your inspiration."
          description="Visit our shop through photos and videos, then explore railing, baluster and gate design references."
        />
        <VideoShowcase />
        <section className="section"><h2>Inside Kirti Stainless Steel.</h2><div className="category-grid three">{shopPhotos.filter(p=>p.kind==="shop").map(p=><article key={p._id}><ProductGallery images={[p.image]} /><h3>{p.title}</h3></article>)}</div></section>
        <section className="section"><h2>Design inspiration.</h2><p>Photo references shared for design selection. Ask us about the material, finish and availability for your project.</p><div className="category-grid three">{shopPhotos.filter(p=>p.kind==="reference").map(p=><article key={p._id}><ProductGallery images={[p.image]} /><h3>{p.title}</h3></article>)}</div></section>
        {gallery.length ? (
          <div className="category-grid three">
            {gallery.map((g) => (
              <article key={g._id}>
                <ProductGallery images={[g.image]} />
                <h2 style={{ fontSize: 22 }}>{g.title}</h2>
                <p>{g.description}</p>
              </article>
            ))}
          </div>
        ) : null}
      </main>
    </Shell>
  );
}
