import type { Update } from "./types";
export const RECENT_WINDOW_MS = 24 * 60 * 60 * 1000;
export const SHOWCASE_LIMIT = 6;
export function shortUpdateTitle(text: string, fallback = "Latest from our shop") {
  const clean = text.replace(/https?:\/\/\S+/g, "").replace(/#[\p{L}\p{M}\p{N}_]+/gu, "").replace(/\s+/g," ").trim();
  if (!clean) return fallback;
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
    .filter(u => (u.image?.url || u.link || u.mediaType === "video") &&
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
export function mergeUpdates(...groups: Update[][]) {
  const seen = new Set<string>();
  return sortedUpdates(groups.flat()).filter(u=>{
    let key = u._id;
    if (u.link) {
      try {
        const url = new URL(u.link);
        // Query values can identify the post itself (watch?v, story_fbid,
        // photo?fbid). Remove only tracking, never the entire query string.
        for (const name of [...url.searchParams.keys()]) {
          if (/^(utm_.+|fbclid|igsh|igshid|mibextid|tracking)$/i.test(name)) url.searchParams.delete(name);
        }
        url.hostname = url.hostname.replace(/^(?:www|m|web)\.(facebook|instagram)\.com$/, "$1.com");
        url.hash = "";
        url.pathname = url.pathname.replace(/\/$/, "") || "/";
        url.searchParams.sort();
        key = url.href;
      } catch { key = u.link; }
    }
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function visibleShopUpdates(updates: Update[]) {
  return updates.filter(u => !u._id.startsWith("facebook-") || (
    Boolean(u.image?.url || u.mediaType === "video") &&
    !!u.title?.trim() && u.title !== "Latest from our shop" &&
    !/new followers|newest followers|welcome.*followers|shout.?out.*followers/i.test(u.title + " " + (u.caption || ""))
  ));
}
