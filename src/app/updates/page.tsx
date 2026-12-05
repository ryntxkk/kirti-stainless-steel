import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { PageHeading, Breadcrumbs, EmptyState } from "@/components/Common";
import { UpdateCard } from "@/components/Updates";
import { getContent } from "@/lib/content";
import { meta } from "@/lib/seo";
export const revalidate = 60;
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const n = Math.max(1, Number(page) || 1);
  return meta(
    "Shop Updates" + (n > 1 ? " — Page " + n : ""),
    "The latest posts, arrivals and everyday updates from Kirti Stainless Steel, Patna.",
    "/updates" + (n > 1 ? "?page=" + n : ""),
  );
}
export default async function Updates({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { updates: allUpdates } = await getContent();
  const updates = allUpdates.filter(u => !u._id.startsWith("facebook-") || (Boolean(u.image?.url || u.mediaType === "video") && u.title !== "Latest from our shop" && !/new followers|newest followers|welcome.*followers|shout.?out.*followers/i.test(u.title+" "+(u.caption || "")))).slice(0,6);
  const { page } = await searchParams;
  const n = page ? Number(page) : 1;
  const pages = Math.max(1, Math.ceil(updates.length / 9));
  if (!Number.isInteger(n) || n < 1 || n > pages) notFound();
  return (
    <Shell>
      <main id="main" className="container page-content">
        <Breadcrumbs items={[{ label: "Updates" }]} />
        <PageHeading
          eyebrow="FROM OUR SHOP"
          title="Latest from Kirti"
          description="Recent photos and videos from our shop. Tap a photo to enlarge it."
        />
        {updates.length ? (
          <>
            <div className="category-grid three">
              {updates.slice((n - 1) * 9, n * 9).map((u) => (
                <UpdateCard key={u._id} update={u} />
              ))}
            </div>
            {pages > 1 && <nav className="pagination" aria-label="Updates pages">
              {n > 1 && (
                <Link
                  className="button outline"
                  href={"/updates?page=" + (n - 1)}
                >
                  ← Newer
                </Link>
              )}
              <span>
                Page {n} of {pages}
              </span>
              {n < pages && (
                <Link
                  className="button outline"
                  href={"/updates?page=" + (n + 1)}
                >
                  Older →
                </Link>
              )}
            </nav>}
          </>
        ) : (
          <EmptyState
            title="Our first updates are on the way."
            text="You’ll find new arrivals and shop updates here as they are shared."
          />
        )}
      </main>
    </Shell>
  );
}
