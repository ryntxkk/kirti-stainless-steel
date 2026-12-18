import Link from "@/components/Link";
import { permanentRedirect } from "next/navigation";
import { Shell } from "@/components/Shell";
import { PageHeading, Breadcrumbs, EmptyState } from "@/components/Common";
import { UpdateCard } from "@/components/Updates";
import { getContentWithUpdates } from "@/lib/content";
import { meta } from "@/lib/seo";
import { SHOWCASE_LIMIT, visibleShopUpdates } from "@/lib/update-utils";

export const revalidate = 60;
export const metadata = meta(
  "Shop Updates",
  "See recent photos and videos from Kirti Stainless Steel, Patna.",
  "/updates",
);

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
      <main id="main" className="container page-content">
        <Breadcrumbs items={[{ label: "Updates" }]} />
        <PageHeading
          eyebrow="FROM OUR SHOP"
          title="Latest from Kirti"
          description="Recent photos and videos from our shop."
        />
        {latest.length ? (
          <div className="category-grid three">
            {latest.map(update => <UpdateCard key={update._id} update={update} />)}
          </div>
        ) : updatesUnavailable ? (
          <p className="notice">We couldn’t load the latest posts. Please try again shortly.</p>
        ) : (
          <EmptyState title="Fresh updates are on the way." text="Check back for new photos and videos from our shop." />
        )}
        <div className="updates-footer">
          {settings.facebookUrl && <a className="button outline" href={settings.facebookUrl} target="_blank" rel="noopener noreferrer">More on Facebook ↗</a>}
          <Link className="text-link" href="/gallery#work-videos">Watch shop video previews</Link>
        </div>
      </main>
    </Shell>
  );
}
