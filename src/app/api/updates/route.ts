import { getContentWithUpdates } from "@/lib/content";
import { recentUpdates, SHOWCASE_LIMIT, visibleShopUpdates } from "@/lib/update-utils";

// Home only gets the last 24 hours. The gallery keeps a small, separate selection.
export async function GET(request: Request) {
  const { updates, updatesUnavailable } = await getContentWithUpdates();
  const now = Date.now();
  const recent = new URL(request.url).searchParams.get("view") === "latest"
    ? visibleShopUpdates(updates).slice(0, SHOWCASE_LIMIT)
    : recentUpdates(updates, now);
  if (updatesUnavailable && !recent.length) {
    return new Response(null, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
  return Response.json(
    { updates: recent, now },
    { headers: { "Cache-Control": "public, max-age=0, s-maxage=15" } },
  );
}
