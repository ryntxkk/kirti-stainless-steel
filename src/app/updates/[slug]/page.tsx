import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { Breadcrumbs } from "@/components/Common";
import { UpdateMedia } from "@/components/UpdateMedia";
import { getContentWithUpdates } from "@/lib/content";
import { SHOWCASE_LIMIT, visibleShopUpdates } from "@/lib/update-utils";
import { meta } from "@/lib/seo";
export const revalidate = 60;
export async function generateStaticParams() {
  // Older permalinks still resolve on demand.
  const { updates } = await getContentWithUpdates();
  return visibleShopUpdates(updates).slice(0, SHOWCASE_LIMIT).map((u) => ({ slug: u.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { updates, rawUpdates } = await getContentWithUpdates();
  const canonical = updates.find((u) => u.slug === slug);
  const u = canonical ?? rawUpdates.find((u) => u.slug === slug);
  if (!u) return { title: "Update not found" };
  return {
    ...meta(u.title, u.caption?.slice(0, 160) || "Latest update from Kirti Stainless Steel.", "/updates/" + slug),
    ...((!canonical || visibleShopUpdates([u]).length === 0) && { robots: { index: false, follow: true } }),
  };
}
export default async function UpdatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { updates, rawUpdates, updatesUnavailable } = await getContentWithUpdates();
  const u = updates.find((u) => u.slug === slug) ?? rawUpdates.find((u) => u.slug === slug);
  if (!u && updatesUnavailable) throw new Error("Updates temporarily unavailable");
  if (!u) notFound();
  return (
    <Shell>
      <main id="main" className="container page-content">
        <Breadcrumbs
          items={[{ label: "Updates", href: "/updates" }, { label: u.title }]}
        />
        <div className="page-heading">
          <p className="eyebrow">FROM OUR SHOP</p>
          <h1>{u.title}</h1>
        </div>
        <UpdateMedia mode="detail" items={[u]} />
      </main>
    </Shell>
  );
}
