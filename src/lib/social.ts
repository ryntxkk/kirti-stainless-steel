export function socialUrl(
  value: string,
  allowYoutube = false,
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
      const videoPath = u.pathname.match(/\/(?:videos|reels?)\/(\d+)\/?$/);
      const queryVideo = /^\/(?:watch\/?|video\.php)$/.test(u.pathname)
        ? u.searchParams.get("v")
        : null;
      const videoId = videoPath?.[1] || (/^\d+$/.test(queryVideo || "") ? queryVideo : null);
      const video = !!videoId || host === "fb.watch" ||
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
