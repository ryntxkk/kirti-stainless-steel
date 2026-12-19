import { socialUrl } from "@/lib/social";
import { UpdateMedia } from "./UpdateMedia";

// Product pages share the same player and fallback as the Updates page.
export function SocialEmbed({ url }: { url: string }) {
  const source = socialUrl(url, true);
  if (!source) return null;
  return <UpdateMedia mode="inline" items={[{
    _id: source.url,
    title: "Product " + (source.isVideo ? "video" : "post"),
    link: source.url,
  }]} />;
}
