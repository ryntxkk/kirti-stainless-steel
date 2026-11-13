import Link from "@/components/Link";
import { Studio } from "@/components/Studio";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Shop Admin",
  robots: { index: false, follow: false },
};
export default function StudioPage() {
  return process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ? (
    <Studio />
  ) : (
    <main className="studio-message">
      <p className="eyebrow">OWNER’S DESK</p>
      <h1>Your admin panel is ready to connect.</h1>
      <p>
        Connect the Sanity project to manage products, categories, updates,
        photographs and shop details here. Setup instructions are in the
        project’s LAUNCH-GUIDE.md.
      </p>
      <Link className="button" href="/">
        Back to website →
      </Link>
    </main>
  );
}
