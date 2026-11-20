import Image from "next/image";
import { shopFront } from "@/lib/shop-media";
import { Shell } from "@/components/Shell";
import { PageHeading, Breadcrumbs, JsonLd } from "@/components/Common";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon } from "@/components/Icons";
import { getContent } from "@/lib/content";
import { phoneLink, whatsappLink, externalLink } from "@/lib/catalog";
import { meta, siteUrl } from "@/lib/seo";
export const revalidate = 60;
export const metadata = meta(
  "Contact & Get a Quote in Patna",
  "Contact Kirti Stainless Steel for product, fabrication and wholesale enquiries. Share your requirement and request a quotation.",
  "/contact",
);
function validMap(s?: string) {
  try {
    const u = new URL(s || "");
    return u.protocol === "https:" &&
      ["www.google.com", "maps.google.com"].includes(u.hostname) &&
      u.pathname.startsWith("/maps")
      ? u.href
      : null;
  } catch {
    return null;
  }
}
export default async function Contact() {
  const { settings: s } = await getContent();
  const phone = phoneLink(s.phone),
    wa = whatsappLink(s.whatsapp);
  const map = validMap(s.mapEmbedUrl);
  return (
    <Shell>
      <main id="main" className="container page-content">
        <Breadcrumbs items={[{ label: "Contact" }]} />
        <PageHeading
          eyebrow="LET’S TALK"
          title="Every project starts with a conversation."
          description="Tell us what you have in mind. A product, a measurement, a design — we’re here to discuss it."
        />
        <div className="contact-grid">
          <div>
            <div className="contact-details">
              {phone && (
                <div className="contact-detail">
                  <Icon name="phone" />
                  <div>
                    <strong>CALL US</strong>
                    <a href={phone}>{s.phone}</a>
                  </div>
                </div>
              )}
              {wa && (
                <div className="contact-detail">
                  <Icon name="whatsapp" />
                  <div>
                    <strong>WHATSAPP</strong>
                    <a href={wa}>Send your requirement ↗</a>
                  </div>
                </div>
              )}
              {s.email && (
                <div className="contact-detail">
                  <Icon name="mail" />
                  <div>
                    <strong>EMAIL</strong>
                    <a href={"mailto:" + s.email}>{s.email}</a>
                  </div>
                </div>
              )}
              {s.showShopDetails && s.address && (
                <div className="contact-detail">
                  <Icon name="pin" />
                  <div>
                    <strong>VISIT OUR SHOP</strong>
                    <p>{s.address}</p>
                    <a className="text-link" href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(s.businessName+", "+s.address)} target="_blank" rel="noopener noreferrer">Find this address on Maps</a>
                  </div>
                </div>
              )}
              {s.showShopDetails && s.openingHours && (
                <div className="contact-detail">
                  <div>
                    <strong>OPENING HOURS</strong>
                    <p style={{ whiteSpace: "pre-line" }}>{s.openingHours}</p>
                  </div>
                </div>
              )}
              {!phone && !wa && !s.email && (
                <p className="notice">
                  Our contact details are being confirmed. Please check back
                  soon.
                </p>
              )}
            </div>
            {externalLink(s.googleReviewUrl) && (
              <a
                className="button outline"
                href={s.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Review us on Google ↗
              </a>
            )}
            <Image className="contact-shop-photo" src={shopFront.url} alt={shopFront.alt} width={900} height={1400} sizes="(max-width:850px) 92vw, 45vw" />
            <h2 style={{ fontSize: 24, marginTop: 30 }}>
              A useful starting point
            </h2>
            <p>
              Include your product name, size, material grade, quantity and
              preferred finish. For custom work, keep your measurements or
              design ready.
            </p>
          </div>
          <EnquiryForm whatsapp={s.whatsapp} />
        </div>
        {s.showShopDetails && map && (
          <iframe
            className="map-frame"
            src={map}
            title="Kirti Stainless Steel location"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        )}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: s.businessName,
            url: siteUrl,
            ...(s.phone ? { telephone: s.phone } : {}),
            ...(s.email ? { email: s.email } : {}),
            ...(s.showShopDetails && s.address ? { address: s.address } : {}),
          }}
        />
      </main>
    </Shell>
  );
}
