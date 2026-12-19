import type { Update } from "./types";
export const RECENT_WINDOW_MS = 24 * 60 * 60 * 1000;
export const SHOWCASE_LIMIT = 6;
export function shortUpdateTitle(text: string, fallback = "Latest from our shop") {
  const clean = text.replace(/https?:\/\/\S+/g, "").replace(/#[\p{L}\p{M}\p{N}_]+/gu, "").replace(/\s+/g," ").trim();
  if (!/[\p{L}\p{N}]/u.test(clean)) return fallback;
  const sentence = clean.split(/(?<=[.!?])\s/)[0];
  if (sentence.length <= 80) return sentence;
  const part = sentence.slice(0,77);
  return part.slice(0,part.lastIndexOf(" ") > 45 ? part.lastIndexOf(" ") : 77).trimEnd()+"…";
}
export function sortedUpdates(updates: Update[], now=Date.now()) {
  return updates.filter(u=>Number.isFinite(Date.parse(u.publishedAt)) && Date.parse(u.publishedAt)<=now)
    .sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt) || a._id.localeCompare(b._id));
}
export function recentUpdates(updates: Update[], now=Date.now()) {
  // Quick Post may only have a social link. Leave text-only announcements
  // on /updates so they don't displace photos and videos on Home.
  return sortedUpdates(visibleShopUpdates(updates), now)
    .filter(u => (u.image?.url || u.link) &&
      now - Date.parse(u.publishedAt) < RECENT_WINDOW_MS)
    .slice(0, 3);
}
export function relativeUpdateTime(date: string, now: number) {
  const ms=now-Date.parse(date); if (!Number.isFinite(ms)) return "";
  if (ms < 60000) return "Just now";
  const minutes=Math.floor(ms/60000); if(minutes<60) return minutes+" min ago";
  const hours=Math.floor(minutes/60); if(hours<24) return hours+" hour"+(hours===1?"":"s")+" ago";
  const days=Math.floor(hours/24); return days+" day"+(days===1?"":"s")+" ago";
}
function updateKey(update: Update) {
  if (!update.link || !URL.canParse(update.link)) return update._id;
  const url = new URL(update.link);
  url.hostname = url.hostname.replace(/^(?:www|m|web)\.(facebook|instagram)\.com$/, "$1.com");
  url.hash = "";
  url.pathname = url.pathname.replace(/\/$/, "") || "/";
  // A reel can be shared as a watch URL or a Page video. Keep resource kinds
  // distinct so a photo and a video can never hide one another.
  if (url.hostname === "facebook.com") {
    const video = url.pathname.match(/\/(?:videos|reels?)\/(\d+)$/)?.[1] ??
      (/^\/(?:watch|video\.php)$/.test(url.pathname) ? url.searchParams.get("v") : null);
    if (video && /^\d+$/.test(video)) return "fb-video:" + video;
    const photo = url.searchParams.get("fbid");
    if (photo && /^\d+$/.test(photo) && /^\/photo(?:\.php)?$/.test(url.pathname)) return "fb-photo:" + photo;
  }
  if (url.hostname === "instagram.com") url.pathname = url.pathname.replace(/^\/reels\//, "/reel/");
  for (const name of [...url.searchParams.keys()]) {
    if (/^(utm_.+|fbclid|igsh|igshid|mibextid|tracking|access_token)$/i.test(name)) url.searchParams.delete(name);
  }
  url.searchParams.sort();
  return url.href;
}

function visibleUpdate(u: Update) {
  if (!u._id.startsWith("facebook-")) return true;
  const title = shortUpdateTitle(u.title || "");
  return !!(u.image?.url || (u.mediaType === "video" && u.link)) &&
    title !== "Latest from our shop" &&
    !/new(?:est)?\s+followers|welcome.*followers|shout.?out.*followers/i.test(title + " " + (u.caption || ""));
}

export function mergeUpdates(...groups: Update[][]) {
  const merged = new Map<string, Update>();
  for (const item of sortedUpdates(groups.flat())) {
    const key = updateKey(item);
    const existing = merged.get(key);
    if (!existing || (!visibleUpdate(existing) && visibleUpdate(item))) {
      merged.set(key, item);
    } else if (visibleUpdate(item)) {
      // A newer manual share often only contains a link. Keep that share's
      // timestamp and slug but retain the imported thumbnail and video flag.
      const mediaType = item.mediaType === "video" ? "video" : existing.mediaType ?? item.mediaType;
      const album = mediaType === "video" ? undefined : existing.album ?? item.album;
      merged.set(key, {
        ...existing,
        title: existing.title === "Latest from our shop" ? item.title : existing.title,
        image: album?.[0] ?? (existing.image?.url ? existing.image : item.image),
        album,
        mediaType,
      });
    }
  }
  // A filtered import may have been replaced by an older editorial share.
  return sortedUpdates([...merged.values()]);
}

export function visibleShopUpdates(updates: Update[]) {
  return updates.filter(visibleUpdate);
}
