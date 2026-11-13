import { Shell } from "@/components/Shell";
import { PageHeading, Breadcrumbs, JsonLd } from "@/components/Common";
import { getContent } from "@/lib/content";
import { meta } from "@/lib/seo";
export const revalidate = 60;
export const metadata = meta(
  "Frequently Asked Questions",
  "Answers about product enquiries, custom fabrication and contacting Kirti Stainless Steel, Patna.",
  "/faq",
);
export default async function FAQ() {
  const { faqs } = await getContent();
  return (
    <Shell>
      <main id="main" className="container page-content">
        <Breadcrumbs items={[{ label: "FAQs" }]} />
        <PageHeading eyebrow="GOOD TO KNOW" title="A few things, answered." />
        <div className="faq-list prose">
          {faqs.map((f) => (
            <details key={f._id}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }}
        />
      </main>
    </Shell>
  );
}
