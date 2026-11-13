import Link from "@/components/Link";
import { Shell } from "@/components/Shell";
import { PageHeading, Breadcrumbs } from "@/components/Common";
import { meta } from "@/lib/seo";
export const metadata = meta(
  "Privacy Policy",
  "How Kirti Stainless Steel handles website enquiries, external services and essential cookies.",
  "/privacy-policy",
);
export default function Privacy() {
  return (
    <Shell>
      <main id="main" className="container page-content">
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
        <PageHeading eyebrow="YOUR INFORMATION" title="Privacy Policy." />
        <article className="prose">
          <p>Last updated: 13 November 2026.</p>
          <h2>Information you share</h2>
          <p>
            When you send an enquiry, we receive the name, phone number, product
            interest and message you provide. We use these details to respond to
            your request and discuss your requirement. Please do not include
            sensitive documents, payment information or unnecessary personal
            details.
          </p>
          <h2>Services used by this website</h2>
          <p>
            The website is designed to use Netlify for hosting, Sanity for
            published product and shop content, and Web3Forms for enquiry
            delivery. These providers may process technical information such as
            IP addresses and request logs according to their own policies.
            Public shop content is stored in Sanity; enquiries are delivered
            through Web3Forms to the shop’s configured email.
          </p>
          <h2>External links and embedded content</h2>
          <p>
            WhatsApp, Facebook, Instagram, YouTube and Google links take you to
            external services. Social posts load only when you choose to load
            them. A Google map may load on the Contact page when shop details
            are enabled. These services may collect information and use cookies
            under their own policies.
          </p>
          <h2>Cookies and security</h2>
          <p>
            The public website does not include advertising or analytics
            tracking. The private Quick Post tool uses an essential login cookie
            lasting up to 90 days, unless you sign out sooner. Rate limiting
            uses a salted identifier derived from a network address, with short
            expiry, to limit abuse. The admin panel uses Sanity’s
            authentication.
          </p>
          <h2>Keeping and correcting information</h2>
          <p>
            Enquiry information should be kept only as long as needed to respond
            and manage the resulting business conversation, subject to
            applicable obligations. Contact the shop to ask about access,
            correction or deletion of information you have shared. The shop will
            review your request.
          </p>
          <h2>Contact</h2>
          <p>
            Use the verified details on our{" "}
            <Link href="/contact">Contact page</Link> for privacy enquiries.
          </p>
        </article>
      </main>
    </Shell>
  );
}
