import Link from "@/components/Link";
import { Shell } from "@/components/Shell";
import { PageHeading, Breadcrumbs } from "@/components/Common";
import Image from "next/image";
import { shopFront } from "@/lib/shop-media";
import { getContent } from "@/lib/content";
import { meta } from "@/lib/seo";
export const revalidate = 60;
export const metadata = meta(
  "About Us — Stainless Steel in Patna",
  "Get to know Kirti Stainless Steel, a fabrication, trading and wholesale business based in Phulwarisharif, Patna.",
  "/about",
);
export default async function About() {
  const { settings: s } = await getContent();
  return (
    <Shell>
      <main id="main" className="container page-content">
        <Breadcrumbs items={[{ label: "About Us" }]} />
        <PageHeading
          eyebrow="KIRTI STAINLESS STEEL"
          title="For the things you build to last."
        />
        <div className="contact-grid section">
          <div className="shop-front-photo">
            <Image src={shopFront.url} alt={shopFront.alt} width={900} height={1400} sizes="(max-width:850px) 92vw, 45vw" />
          </div>
          <div className="prose">
            <h2>
              A local conversation.
              <br />A world of possibilities.
            </h2>
            <p style={{ whiteSpace: "pre-line" }}>{s.about}</p>
            <p>
              Whether you are exploring a railing design, sourcing raw stock or
              looking for the right fitting, start with your requirement. We can
              discuss the material, measurements and finish with you.
            </p>
            <Link className="button" href="/contact">
              Talk to us →
            </Link>
          </div>
        </div>
        <div className="why-grid">
          {s.whyChooseUs.map((w) => (
            <div className="why-item" key={w.title}>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
      </main>
    </Shell>
  );
}
