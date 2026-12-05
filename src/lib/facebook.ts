import "server-only";
import type { Update } from "./types";
import { shortUpdateTitle } from "./update-utils";
// Read-only integration. Credentials never leave the server or enter a query URL.
export async function getFacebookUpdates(): Promise<Update[]> {
  const page=process.env.FACEBOOK_PAGE_ID, token=process.env.FACEBOOK_PAGE_ACCESS_TOKEN;
  const version=process.env.FACEBOOK_GRAPH_API_VERSION || "v27.0";
  if (!page || !token || !/^\d+$/.test(page) || !/^v\d+\.0$/.test(version)) return [];
  try {
    const url=new URL("https://graph.facebook.com/"+version+"/"+page+"/posts");
    url.searchParams.set("fields","id,message,created_time,permalink_url,full_picture,attachments{media_type}");
    url.searchParams.set("limit","100");
    const response=await fetch(url,{headers:{Authorization:"Bearer "+token},next:{revalidate:60},signal:AbortSignal.timeout(8000)});
    if(!response.ok){
      // Log only numeric diagnostics, never Graph messages, URLs or credentials.
      const failure = await response.json().catch(() => null);
      console.warn("Facebook sync failed", {
        status: response.status,
        code: typeof failure?.error?.code === "number" ? failure.error.code : undefined,
        subcode: typeof failure?.error?.error_subcode === "number" ? failure.error.error_subcode : undefined,
      });
      return [];
    }
    const body=await response.json(); if(!Array.isArray(body.data))return [];
    return body.data.flatMap((p: Record<string, any>)=>{
      if(typeof p.id!=="string" || !/^\d+_\d+$/.test(p.id) || typeof p.created_time!=="string" || !Number.isFinite(Date.parse(p.created_time))) return [];
      const title=shortUpdateTitle(typeof p.message==="string" ? p.message : "");
      let image: Update["image"];
      try {const picture=new URL(p.full_picture);if(picture.protocol==="https:" && picture.hostname.endsWith(".fbcdn.net")) image={url:picture.href,alt:title};}catch{}
      let link="https://www.facebook.com/"+p.id;
      try {const u=new URL(p.permalink_url);if(u.protocol==="https:" && ["facebook.com","www.facebook.com"].includes(u.hostname))link=u.href;}catch{}
      return [{_id:"facebook-"+p.id,slug:"facebook-"+p.id,title,caption:typeof p.message==="string"?p.message.slice(0,1500):undefined,link,image,publishedAt:new Date(p.created_time).toISOString(),mediaType:(p.attachments?.data?.[0]?.media_type?.toLowerCase()==="video" || /\/(reel|videos|watch)[/?]/.test(link))?"video":"post"} satisfies Update];
    });
  } catch { return []; }
}
