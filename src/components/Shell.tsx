import Link from "@/components/Link";
import { getContent } from "@/lib/content";
import { Header } from "./Header";
import { Icon } from "./Icons";
import {
  categoryPath,
  externalLink,
  phoneLink,
  whatsappLink,
} from "@/lib/catalog";
export async function Shell({ children }: { children: React.ReactNode }) {
  const { settings: s, categories } = await getContent();
  const phone = phoneLink(s.phone),
    wa = whatsappLink(s.whatsapp);
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header
        categories={categories.map(({ _id, parentId, title, slug, order }) => ({
          _id, parentId, title, slug, order,
        }))}
        whatsapp={s.whatsapp}
      />
      {children}
      <section className="quote-strip">
        <div className="container">
          <div>
            <p className="eyebrow">LET’S BUILD SOMETHING LASTING</p>
            <h2>Your idea. Our next conversation.</h2>
          </div>
          <Link className="button light" href="/contact">
            Discuss your requirement <Icon name="arrow" />
          </Link>
        </div>
      </section>
      <footer>
        <div className="container footer-grid">
          <div>
            <Link href="/" className="footer-brand">
              KIRTI<span>STAINLESS STEEL</span>
            </Link>
            <p>
              Materials for stronger spaces.
              <br />
              Details for a finer finish.
            </p>
            <div className="social-links">
              {externalLink(s.facebookUrl) && (
                <a
                  href={s.facebookUrl}
                  aria-label="Facebook"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="facebook" />
                </a>
              )}
              {externalLink(s.instagramUrl) && (
                <a
                  href={s.instagramUrl}
                  aria-label="Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="instagram" />
                </a>
              )}
            </div>
          </div>
          <div>
            <h3>Explore</h3>
            {[
              ["/products", "Products"],
              ["/updates", "Recent Updates"],
              ["/gallery", "Our Work"],
              ["/about", "About Us"],
              ["/faq", "FAQs"],
            ].map(([h, t]) => (
              <Link key={h} href={h}>
                {t}
              </Link>
            ))}
          </div>
          <div>
            <h3>Our collection</h3>
            {categories
              .filter((c) => !c.parentId)
              .slice(0, 4)
              .map((c) => (
                <Link key={c._id} href={categoryPath(c, categories)}>
                  {c.title}
                </Link>
              ))}
          </div>
          <div>
            <h3>Let’s talk</h3>
            {phone && <a href={phone}>{s.phone}</a>}
            {wa && <a href={wa}>Enquire on WhatsApp</a>}
            {s.email && <a href={"mailto:" + s.email}>{s.email}</a>}
            {s.showShopDetails && s.address && <p>{s.address}</p>}
            {externalLink(s.googleReviewUrl) && (
              <a
                href={s.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Review us on Google ↗
              </a>
            )}
            <Link href="/contact">
              Contact us <span aria-hidden>↗</span>
            </Link>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} {s.businessName}
          </span>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <span>Crafted for lasting impressions.</span>
        </div>
      </footer>
      <div className="mobile-bottom">
        <a href={phone || "/contact"}>
          <Icon name="phone" />
          {phone ? "Call us" : "Contact us"}
        </a>
        <a href={wa || "/contact"}>
          <Icon name="whatsapp" />
          {wa ? "WhatsApp" : "Get a quote"}
        </a>
      </div>
    </>
  );
}
