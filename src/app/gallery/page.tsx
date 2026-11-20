import Link from "@/components/Link";
import { shopPhotos } from "@/lib/shop-media";
import { VideoShowcase } from "@/components/VideoShowcase";
import { Shell } from "@/components/Shell";
import { PageHeading, Breadcrumbs } from "@/components/Common";
import { ProductGallery } from "@/components/ProductGallery";
import { getContent } from "@/lib/content";
import { whatsappLink } from "@/lib/catalog";
import { meta } from "@/lib/seo";
export const revalidate = 60;
export const metadata = meta("Our Work — Steel Designs & Videos", "Browse railing videos, baluster details and gate and grill design references shared by Kirti Stainless Steel, Patna.", "/gallery");
export default async function Gallery() {
 const {gallery,settings:s}=await getContent();
 const groups=[{id:"balusters",title:"Balusters & decorative details",ids:["laser-balusters","steel-balusters","acrylic-balusters","colour-balusters"]},{id:"railings",title:"Balcony railing references",ids:["glass-balcony","curved-balcony","diamond-balcony","straight-balcony"]},{id:"gates",title:"Gates, doors & window grills",ids:["decorative-gate","steel-door","wave-window-grill","floral-window-grill","arched-window-grill"]}];
 return <Shell><main id="main" className="container page-content work-page"><Breadcrumbs items={[{label:"Our Work"}]} />
 <PageHeading eyebrow="PHOTOS · VIDEOS · DESIGN IDEAS" title="Explore the details. Find your style." description="Short videos from our channel, product close-ups and design references to help explain what you are looking for." />
 <nav className="work-jumps" aria-label="Browse gallery sections"><a href="#work-videos">Videos</a>{groups.map(g=><a key={g.id} href={"#"+g.id}>{g.title.split(" & ")[0].replace(" references","")}</a>)}</nav>
 <div id="work-videos"><VideoShowcase /></div>
 <p className="reference-note">Photos below include design references shared for selection; they are not all completed Kirti projects. Tap a photo to enlarge it, then ask us about its material, finish and availability.</p>
 {groups.map(group=><section className="section work-section" id={group.id} key={group.id}><h2>{group.title}</h2><div className="work-photo-grid">{group.ids.map(id=>{const p=shopPhotos.find(p=>p._id===id)!;return <article className="work-photo-card" key={id}><ProductGallery images={[p.image]} sizes="(max-width:600px) 44vw, (max-width:1000px) 28vw, 260px" /><h3>{p.title}</h3><a className="text-link" href={whatsappLink(s.whatsapp,"Hello Kirti Stainless Steel, I would like to enquire about this design: "+p.title)||"/contact"}>Enquire about this design</a></article>})}</div></section>)}
 {gallery.length>0&&<section className="section"><h2>More from our work.</h2><div className="work-photo-grid">{gallery.map(g=><article className="work-photo-card" key={g._id}><ProductGallery images={[g.image]} sizes="(max-width:600px) 44vw, 260px" /><h3>{g.title}</h3><p>{g.description}</p></article>)}</div></section>}
 <div className="page-next"><div><h2>Have a design in mind?</h2><p>Share the photo with your measurements and quantity to discuss a quotation.</p></div><Link className="button" href="/contact">Discuss your requirement</Link></div>
 </main></Shell>;
}
