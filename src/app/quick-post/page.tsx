import { QuickPost } from "@/components/QuickPost";
import { postingConfigured, isAuthenticated } from "@/lib/quick-post";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Quick Post",
  robots: { index: false, follow: false },
  manifest: "/quick-post/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Kirti Post",
    statusBarStyle: "default",
  },
};
export default async function Page() {
  return (
    <QuickPost
      authenticated={await isAuthenticated()}
      configured={postingConfigured()}
    />
  );
}
