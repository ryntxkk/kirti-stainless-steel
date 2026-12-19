import "server-only";
import type { Update } from "./types";
import { shortUpdateTitle } from "./update-utils";
import { facebookMedia } from "./social";
import { facebookPhotos } from "./facebook-photos";
// [] means no posts or no integration. null means retain the last good feed.
export async function getFacebookUpdates(): Promise<Update[] | null> {
  const page=process.env.FACEBOOK_PAGE_ID, token=process.env.FACEBOOK_PAGE_ACCESS_TOKEN;
  const version=process.env.FACEBOOK_GRAPH_API_VERSION || "v27.0";
  if (!page && !token) return [];
  if (!page || !token || !/^\d+$/.test(page) || !/^v\d+\.0$/.test(version)) return null;
  try {
    const url=new URL("https://graph.facebook.com/"+version+"/"+page+"/posts");
    url.searchParams.set("limit","100");
    const signal = AbortSignal.timeout(8000);
    const requestPosts = (attachmentFields: string) => {
      url.searchParams.set("fields", `id,message,created_time,permalink_url,full_picture,attachments{${attachmentFields}}`);
      return fetch(url.href, { headers: { Authorization: "Bearer " + token }, next: { revalidate: 60 }, signal });
    };
    let response = await requestPosts(
      "media_type,type,target{id,url},media,subattachments.limit(10){media_type,type,media}",
    );
    // Preserve video playback if the richer album projection is unsupported.
    // All attempts share one timeout. Never retry auth or rate-limit failures.
    for (const fallback of ["media_type,target{id,url}", "media_type"]) {
      if (response.status !== 400) break;
      const failure = await response.clone().json().catch(() => null);
      if (failure?.error?.code !== 100) break;
      response = await requestPosts(fallback);
    }
    if(!response.ok){
      // Log only numeric diagnostics, never Graph messages, URLs or credentials.
      const failure = await response.json().catch(() => null);
      console.warn("Facebook sync failed", {
        status: response.status,
        code: typeof failure?.error?.code === "number" ? failure.error.code : undefined,
        subcode: typeof failure?.error?.error_subcode === "number" ? failure.error.error_subcode : undefined,
      });
      return null;
    }
    const body=await response.json();
    if (!Array.isArray(body?.data)) return null;
    return body.data.flatMap((p: Record<string, any>)=>{
      if(typeof p?.id!=="string" || !/^\d+_\d+$/.test(p.id) || typeof p.created_time!=="string" || !Number.isFinite(Date.parse(p.created_time))) return [];
      const title=shortUpdateTitle(typeof p.message==="string" ? p.message : "");
      const media = facebookMedia(p.permalink_url, p.attachments?.data);
      return [{
        _id: "facebook-" + p.id, slug: "facebook-" + p.id, title,
        caption: typeof p.message === "string" ? p.message.slice(0, 1500) : undefined,
        link: media.url || "https://www.facebook.com/" + p.id,
        ...facebookPhotos(title, p.full_picture, p.attachments?.data, media.isVideo),
        publishedAt: new Date(p.created_time).toISOString(),
        mediaType: media.isVideo ? "video" : "post",
      } satisfies Update];
    });
  } catch { return null; }
}
