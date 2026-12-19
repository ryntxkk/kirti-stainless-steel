import Link from "@/components/Link";
import { permanentRedirect } from "next/navigation";
import { Shell } from "@/components/Shell";
import { Breadcrumbs } from "@/components/Common";
import { UpdatesFeed } from "@/components/Updates";
import { getContentWithUpdates } from "@/lib/content";
import { Icon } from "@/components/Icons";
import { shopPhotos, shopVideos } from "@/lib/shop-media";
import { meta } from "@/lib/seo";
import { SHOWCASE_LIMIT, visibleShopUpdates } from "@/lib/update-utils";

export const revalidate = 60;
export const metadata = meta(
  "Shop Updates",
  "See recent photos and videos from Kirti Stainless Steel, Patna.",
  "/updates",
);

// These are the shop’s own previews. Never timestamp them as Facebook posts.
function clip(id: string) {
  return shopVideos.filter(v => v.id === id).map(v => ({
    _id: v.id, title: v.title, preview: v.preview, link: v.url, image: { url: v.poster, alt: v.title },
  }));
}
const highlights = [
  ...clip("mbToqUoRcGE"),
  ...shopPhotos.filter(photo => photo._id === "laser-balusters"),
  ...clip("eLRtlH-OCqE"),
];

export default async function Updates({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  if ((await searchParams).page !== undefined) permanentRedirect("/updates");
  const { updates, settings, updatesUnavailable } = await getContentWithUpdates();
  const latest = visibleShopUpdates(updates).slice(0, SHOWCASE_LIMIT);
  return (
    <Shell>
      <main id="main" className="container page-content updates-page">
        <Breadcrumbs items={[{ label: "Updates" }]} />
        <div className="feed-heading">
          <div>
            <p className="eyebrow">FROM OUR SHOP</p>
            <h1>Latest from Kirti</h1>
          </div>
          {settings.facebookUrl && <a className="feed-facebook" aria-label="Visit Kirti Stainless Steel on Facebook" href={settings.facebookUrl} target="_blank" rel="noopener noreferrer">
            <Icon name="facebook" size={18} /><span>Visit Facebook</span><Icon name="external" size={16} />
          </a>}
        </div>
        <UpdatesFeed updates={latest} initialTime={Date.now()} initialError={updatesUnavailable} highlights={highlights} />
        <div className="feed-footer">
          <Link className="text-link" href="/gallery">Explore all our work <Icon name="arrow" size={17} /></Link>
        </div>
      </main>
    </Shell>
  );
}
