"use client";
import { useState } from "react";
import { socialUrl } from "@/lib/social";
export function SocialEmbed({
  url,
  page = false,
  video = false,
}: {
  url: string;
  page?: boolean;
  video?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const s = socialUrl(url, true);
  if (!s) return null;
  const embed =
    page &&
    s.platform === "Facebook" &&
    new URL(s.url).hostname.endsWith("facebook.com")
      ? "https://www.facebook.com/plugins/page.php?href=" +
        encodeURIComponent(s.url) +
        "&tabs=timeline&width=340&height=450&small_header=true"
      : video && s.platform === "Facebook" && s.embed
        ? "https://www.facebook.com/plugins/video.php?href="+encodeURIComponent(s.url)+"&show_text=false&autoplay=false"
        : s.embed;
  return (
    <div className={"embed-shell"+(s.platform === "YouTube" ? " youtube-embed" : "")}>
      {embed &&
        (loaded ? (
          <iframe
            src={embed}
            loading="lazy"
            title={s.platform + " " + (page ? "Page updates" : "post")}
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <>
            <p>
              Load this {s.platform} post to view it here. This connects to{" "}
              {s.platform} and may use cookies.
            </p>
            <button
              className="button small outline"
              onClick={() => setLoaded(true)}
            >
              Load {s.platform} {page ? "page" : "post"}
            </button>
          </>
        ))}
      <a
        className="text-link"
        href={s.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        View on {s.platform} ↗
      </a>
      {loaded && <p>If the post is unavailable here, use the link above.</p>}
    </div>
  );
}
