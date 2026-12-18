import Link from "@/components/Link";
import Image from "next/image";
import { Shell } from "@/components/Shell";
import { Icon } from "@/components/Icons";
import { CategoryCard, ProductCard } from "@/components/Cards";
import { RecentUpdates } from "@/components/Updates";
import { JsonLd } from "@/components/Common";
import { getContent, getContentWithUpdates } from "@/lib/content";
import { recentUpdates } from "@/lib/update-utils";
import { whatsappLink } from "@/lib/catalog";
import { meta, businessSchema } from "@/lib/seo";
export const revalidate = 60;
export async function generateMetadata() {
  const { settings: s } = await getContent();
  return meta(
    "SS Railings, Balusters & Pillars in Patna",
    `Explore railings, balusters, master pillars, pipes and fittings at ${s.businessName}, Phulwari Sharif, Patna. Contact us on WhatsApp for a quote.`,
    "/",
  );
}
export default async function Home() {
  const {
    settings: s,
    categories,
    products,
    updates,
    updatesUnavailable,
    faqs,
    unavailable,
  } = await getContentWithUpdates();
  const initialTime = Date.now();
  const roots = categories.filter((c) => !c.parentId);
  const title = s.heroTitle.split("\n");
  return (
    <Shell>
      <main id="main">
        <div className="container">
          <section className="hero">
            <div className="hero-copy">
              <p className="eyebrow">{s.tagline}</p>
              <h1>
                {title[0]}
                {title[1] && (
                  <>
                    <br />
                    <span>{title.slice(1).join(" ")}</span>
                  </>
                )}
              </h1>
              <p className="hero-description">{s.heroDescription}</p>
              <div className="hero-actions">
                <Link href="/products" className="button">
                  View products <Icon name="arrow" size={18} />
                </Link>
                <a
                  href={whatsappLink(s.whatsapp) || "/contact"}
                  className="button outline"
                >
                  <Icon name="whatsapp" size={18} />
                  {s.whatsapp ? "WhatsApp us" : "Get a quote"}
                </a>
              </div>
              <p className="hero-note">
                FOR HOMES. FOR BUSINESS. FOR WHAT’S NEXT.
              </p>
            </div>
            <div className="hero-visual">
              <Image className="hero-image detail-photo" fill priority
                src={s.heroImage?.url || "/images/hero-steel-detail.webp"}
                alt={s.heroImage?.alt || "Illustrative brushed steel master pillar with a copper inlay and glass railing"}
                sizes="(max-width:850px) 92vw, 50vw" />
            </div>
          </section>
          <div className="benefit-bar">
            {[
              "FABRICATION",
              "TRADING & WHOLESALE",
              "CUSTOM REQUIREMENTS",
              "BASED IN PATNA",
            ].map((t) => (
              <span key={t}>
                <Icon name="check" size={17} />
                {t}
              </span>
            ))}
          </div>
          {unavailable && (
            <p className="notice">
              Showing saved designs while we reconnect. Please contact us for the latest availability.
            </p>
          )}
          <div className="home-grid">
            <RecentUpdates
              updates={recentUpdates(updates, initialTime)}
              initialError={updatesUnavailable}
              settings={{ phone: s.phone, whatsapp: s.whatsapp, facebookUrl: s.facebookUrl }}
              initialTime={initialTime}
            />
            <div className="home-main">
              <section className="section">
                <div className="section-top">
                  <div>
                    <p className="eyebrow">BUILT AROUND YOUR NEEDS</p>
                    <h2>Explore our collection.</h2>
                  </div>
                  <Link className="text-link" href="/products">
                    All categories <Icon name="arrow" size={16} />
                  </Link>
                </div>
                <div className="category-grid">
                  {roots.map((c, i) => (
                    <CategoryCard
                      key={c._id}
                      category={c}
                      categories={categories}
                      index={i}
                    />
                  ))}
                </div>
              </section>
              <section className="section">
                <div className="section-top">
                  <div>
                    <p className="eyebrow">A CLOSER LOOK</p>
                    <h2>{products.some(p=>p.featured) ? "Featured products." : "Details from our collection."}</h2>
                  </div>
                </div>
                {products.some((p) => p.featured) ? (
                  <div className="category-grid">
                    {products
                      .filter((p) => p.featured)
                      .slice(0, 6)
                      .map((p) => (
                        <ProductCard
                          key={p._id}
                          product={p}
                          categories={categories}
                        />
                      ))}
                  </div>
                ) : (
                  <div className="category-grid">{categories.filter(c=>["square-baluster-with-laser-printing", "standard-baluster", "glass-railing"].includes(c.slug)).map((c,i)=><CategoryCard key={c._id} category={c} categories={categories} index={i} />)}</div>
                )}
              </section>
              <section className="section">
                <p className="eyebrow">WHY KIRTI STAINLESS STEEL</p>
                <h2>
                  Good work starts
                  <br />
                  with the right details.
                </h2>
                <div className="why-grid">
                  {s.whyChooseUs.map((w, i) => (
                    <div className="why-item" key={w.title}>
                      <span>0{i + 1}</span>
                      <h3>{w.title}</h3>
                      <p>{w.text}</p>
                    </div>
                  ))}
                </div>
              </section>
              <section className="section about-panel">
                <p className="eyebrow">ROOTED IN PATNA</p>
                <h2>
                  Steel for the spaces
                  <br />
                  you’re building.
                </h2>
                <p>{s.about}</p>
                <Link href="/about" className="text-link">
                  Get to know us <Icon name="arrow" size={16} />
                </Link>
              </section>
              <section className="section">
                <div className="section-top">
                  <div>
                    <p className="eyebrow">A LITTLE HELP</p>
                    <h2>Before you enquire.</h2>
                  </div>
                  <Link href="/faq" className="text-link">
                    All FAQs ↗
                  </Link>
                </div>
                <div className="faq-list">
                  {faqs.slice(0, 3).map((f) => (
                    <details key={f._id}>
                      <summary>{f.question}</summary>
                      <p>{f.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
        <JsonLd data={businessSchema(s)} />
      </main>
    </Shell>
  );
}
