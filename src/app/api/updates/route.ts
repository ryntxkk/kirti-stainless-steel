import { getContentWithUpdates } from "@/lib/content";
import { recentUpdates } from "@/lib/update-utils";

// The public sidebar needs at most three posts, never the full CMS payload.
export async function GET() {
  const { updates, updatesUnavailable } = await getContentWithUpdates();
  const now = Date.now();
  const recent = recentUpdates(updates, now);
  if (updatesUnavailable && !recent.length) {
    return new Response(null, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
  return Response.json(
    { updates: recent, now },
    { headers: { "Cache-Control": "public, max-age=0, s-maxage=15" } },
  );
}
