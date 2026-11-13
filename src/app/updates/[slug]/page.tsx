import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { Breadcrumbs } from "@/components/Common";
import { UpdateCard } from "@/components/Updates";
import { getContent } from "@/lib/content";
import { meta } from "@/lib/seo";
export const revalidate = 60;
export async function generateStaticParams() {
  return (await getContent()).updates.map((u) => ({ slug: u.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const u = (await getContent()).updates.find((u) => u.slug === slug);
  return u
    ? meta(
        u.title,
        u.caption?.slice(0, 160) || "Latest update from Kirti Stainless Steel.",
        "/updates/" + slug,
      )
    : { title: "Update not found" };
}
export default async function UpdatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const u = (await getContent()).updates.find((u) => u.slug === slug);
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
        <div className="prose">
          <UpdateCard update={u} />
        </div>
      </main>
    </Shell>
  );
}
