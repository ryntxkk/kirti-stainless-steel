import Link from "@/components/Link";
import { Shell } from "@/components/Shell";
import { PageHeading } from "@/components/Common";
export default function NotFound() {
  return (
    <Shell>
      <main id="main" className="container page-content">
        <PageHeading
          eyebrow="404 · PAGE NOT FOUND"
          title="This piece doesn’t fit."
          description="The page may have moved, or the link may be incomplete. Let’s get you back to the collection."
        />
        <Link className="button" href="/products">
          Explore products →
        </Link>
      </main>
    </Shell>
  );
}
