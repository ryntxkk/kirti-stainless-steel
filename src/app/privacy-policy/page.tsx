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
          <p>Last updated 18 December 2026.</p>
          <h2>Information you share</h2>
          <p>
            When you send an enquiry, we receive the name, phone number, product
            interest and message you provide. We use these details to respond to
            your request and discuss your requirement. Please do not include
            sensitive documents, payment information or unnecessary personal
            details.
          </p>
          <h2>How your enquiry reaches us</h2>
          <p>
            Opening WhatsApp passes your prepared message to WhatsApp. You can
            edit it before you press Send. The shop receives it only after you
            send it. If email enquiries are enabled and you choose email,
            Web3Forms forwards your form details to the shop.
          </p>
          <h2>Website services</h2>
          <p>
            Netlify hosts the site and Sanity stores the public catalogue and
            shop content. These services may process technical information such
            as your IP address and request logs.
          </p>
          <h2>External links and embedded content</h2>
          <p>
            WhatsApp, Facebook, Instagram, YouTube and Google links take you to
            external services. You may see photos and video previews from our
            social accounts. Embedded players and the Google map load when you
            open them. These services may collect information and use cookies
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
