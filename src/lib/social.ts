function facebookVideoId(url: URL) {
  const path = url.pathname.match(/\/(?:videos|reels?)\/(\d+)\/?$/);
  if (path) return path[1];
  const id = /^\/(?:watch\/?|video\.php)$/.test(url.pathname) ? url.searchParams.get("v") : null;
  return id && /^\d+$/.test(id) ? id : null;
}

export function socialUrl(
  value: string,
  allowYoutube = false,
  knownVideo = false,
): { url: string; platform: string; embed: string | null; isVideo: boolean } | null {
  try {
    const u = new URL(value);
    if (u.protocol !== "https:" || u.username || u.password || u.port)
      return null;
    const host = u.hostname.toLowerCase().replace(/^www\./, "");
    const fb =
      host === "facebook.com" ||
      host === "m.facebook.com" ||
      host === "web.facebook.com" ||
      host === "fb.com" ||
      host === "fb.watch";
    const ig = host === "instagram.com";
    if (
      !fb &&
      !ig &&
      !(
        allowYoutube &&
        ["youtube.com", "m.youtube.com", "youtu.be"].includes(host)
      )
    )
      return null;
    if (u.pathname === "/" || /^\/(?:l\.php|login(?:\.php)?|logout\.php|sharer(?:\.php)?)(?:\/|$)/i.test(u.pathname))
      return null;
    u.hash = "";
    for (const key of [...u.searchParams.keys()])
      if (/^(?:utm_.*|fbclid|igsh|igshid|mibextid|access_token)$/i.test(key))
        u.searchParams.delete(key);
    if (ig) {
      const match = u.pathname.match(/^\/(p|reels?|tv)\/([A-Za-z0-9_-]+)\/?$/);
      return {
        url: u.href,
        platform: "Instagram",
        isVideo: /^\/(?:share\/)?(?:reels?|tv)\//.test(u.pathname),
        embed: match
          ? "https://www.instagram.com/" + (match[1] === "reels" ? "reel" : match[1]) + "/" + match[2] + "/embed/"
          : null,
      };
    }
    if (fb) {
      const videoId = facebookVideoId(u);
      const video = knownVideo || !!videoId || host === "fb.watch" ||
        /\/(?:videos|reels?|share\/[rv])\//.test(u.pathname) || /^\/watch\/?$/.test(u.pathname);
      // Use Meta's canonical video permalink inside the plugin. Keep the
      // original URL as the external destination for Facebook and app links.
      const target = videoId ? "https://www.facebook.com/video.php?v=" + videoId : u.href;
      const embed = new URL("https://www.facebook.com/plugins/" + (video ? "video.php" : "post.php"));
      embed.searchParams.set("href", target);
      embed.searchParams.set("show_text", String(!video));
      embed.searchParams.set("width", "500");
      return {
        url: u.href,
        platform: "Facebook",
        isVideo: video,
        // Share links carry opaque redirect codes, not embeddable post IDs.
        embed: ["fb.watch", "fb.com"].includes(host) || u.pathname.startsWith("/share/") ? null : embed.href,
      };
    }
    const id =
      host === "youtu.be"
        ? u.pathname.slice(1)
        : u.searchParams.get("v") ||
          u.pathname.match(/^\/(?:shorts|embed)\/([A-Za-z0-9_-]+)/)?.[1];
    return id && /^[A-Za-z0-9_-]{11}$/.test(id)
      ? {
          url: u.href,
          platform: "YouTube",
          isVideo: true,
          embed: "https://www.youtube-nocookie.com/embed/" + id,
        }
      : null;
  } catch {
    return null;
  }
}

// A Page post's ID may refer to a story or album. Only explicit video URLs
// identify a playable attachment. Keep the original permalink as the fallback.
export function facebookMedia(permalink: unknown, attachments: unknown) {
  const parsed = typeof permalink === "string" ? socialUrl(permalink) : null;
  const original = parsed?.platform === "Facebook" ? parsed : null;
  if (original && facebookVideoId(new URL(original.url))) {
    return { url: original.url, isVideo: true };
  }
  let isVideo = !!original?.isVideo;
  for (const item of Array.isArray(attachments) ? attachments : []) {
    if (typeof item?.media_type !== "string" || item.media_type.toLowerCase() !== "video") continue;
    isVideo = true;
    const target = typeof item.target?.url === "string" ? socialUrl(item.target.url) : null;
    if (target?.platform === "Facebook" && facebookVideoId(new URL(target.url))) {
      return { url: target.url, isVideo: true };
    }
  }
  return { url: original?.url, isVideo };
}
