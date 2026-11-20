import Link from "@/components/Link";
import Image from "next/image";
import { Shell } from "@/components/Shell";
import { PageHeading, Breadcrumbs } from "@/components/Common";
import { shopFront } from "@/lib/shop-media";
import { getContent } from "@/lib/content";
import { categoryPath } from "@/lib/catalog";
import { meta } from "@/lib/seo";
export const revalidate = 60;
export const metadata = meta("About Kirti Stainless Steel in Patna", "Learn about our stainless steel fabrication, trading and wholesale business, product range and enquiry process in Phulwari Sharif, Patna.", "/about");
export default async function About() {
 const {settings:s,categories}=await getContent();
 const services=[
  {title:"Fabrication",text:"Discuss railings, gates, grills, frames and other steelwork for your space. Share a design or measurements so the material, dimensions and finish can be discussed."},
  {title:"Trading",text:"Explore pipes, raw stock, railing components, fittings and hardware. Share the item name, required grade, size and quantity to check a suitable option."},
  {title:"Wholesale enquiries",text:"For bulk requirements, send an item-wise list with quantities and specifications. Confirm availability, quotation and collection or delivery arrangements with the shop."}
 ];
 return <Shell><main id="main" className="container page-content about-page">
  <Breadcrumbs items={[{label:"About Us"}]} />
  <PageHeading eyebrow="ABOUT THE BUSINESS" title="Kirti Stainless Steel, Patna." description="Stainless steel fabrication, trading and wholesale in Phulwari Sharif." />
  <section className="business-profile">
   <div className="profile-copy"><h2>What we do.</h2><p>{s.about}</p><p>Our range brings together finished design options and the materials and components used to build them. You can explore a railing or gate design, compare baluster styles, or enquire about pipes, fittings and hardware for a specific requirement.</p>
   <dl className="business-facts"><div><dt>Business</dt><dd>{s.businessName}</dd></div><div><dt>Activities</dt><dd>Fabrication · Trading · Wholesale</dd></div><div><dt>Based in</dt><dd>Phulwari Sharif, Patna, Bihar</dd></div><div><dt>Quotations</dt><dd>Based on your product, specifications and quantity</dd></div></dl></div>
   <figure className="profile-photo"><Image src={shopFront.url} alt={shopFront.alt} width={900} height={1400} sizes="(max-width:700px) 80vw, 340px" /><figcaption>Our shop in Phulwari Sharif, Patna.</figcaption></figure>
  </section>
  <section className="section"><h2>Three ways we can help.</h2><div className="service-grid">{services.map(item=><article className="business-card" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>
  <section className="section"><h2>Our product range.</h2><p>Browse a category to see designs and share a specific requirement.</p><div className="range-links">{categories.filter(c=>!c.parentId).map(c=><Link href={categoryPath(c,categories)} key={c._id}>{c.title}</Link>)}</div></section>
  <section className="section process-panel"><h2>How to enquire.</h2><p className="process-intro">Three steps to help us understand your requirement.</p><ol className="process-list" role="list"><li><h3>Share your requirement</h3><p>Send the product name, a design photo or a simple sketch, along with the intended use.</p></li><li><h3>Discuss the details</h3><p>Specify dimensions, quantity, material grade and finish. Mention your project location for custom work.</p></li><li><h3>Confirm before ordering</h3><p>Check the final specifications, availability, quotation, timeline and collection or delivery arrangements with the shop.</p></li></ol></section>
  <div className="page-next"><div><h2>Explore before you enquire.</h2><p>Our Work has photos and short videos. Contact has the details you need to request a quote.</p></div><div className="page-next-actions"><Link className="button outline" href="/gallery">View Our Work</Link><Link className="button" href="/contact">Request a quote</Link></div></div>
 </main></Shell>;
}
