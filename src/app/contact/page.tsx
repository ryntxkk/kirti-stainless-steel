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
          eyebrow="CONTACT & VISIT"
          title="Contact us. Request a quote."
          description="Call for a product query, send a design on WhatsApp, or fill in your requirement below."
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
                    <a className="text-link" href={externalLink(s.mapUrl) || "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(s.businessName+", "+s.address)} target="_blank" rel="noopener noreferrer">Open shop on Google Maps</a>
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
            {s.showShopDetails && s.address && <div className="visit-note"><h2>Planning a visit?</h2><p>Call before travelling to confirm shop availability and the item you want to see. Use the Maps link above to locate the shop.</p></div>}
            <h2 style={{ fontSize: 24, marginTop: 30 }}>
              What to include in your enquiry
            </h2>
            <ul className="enquiry-checklist"><li>Product name or a reference design</li><li>Size or measurements, and quantity</li><li>Material grade and preferred finish, if known</li><li>Project location and when you need it</li></ul><p className="form-note">Have a photo or drawing? Attach it in WhatsApp after opening the conversation.</p>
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
