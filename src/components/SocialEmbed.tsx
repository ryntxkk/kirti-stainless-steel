"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import type { Photo } from "@/lib/types";
import { socialUrl } from "@/lib/social";

export function SocialEmbed({
  url,
  video = false,
  poster,
  title,
}: {
  url: string;
  video?: boolean;
  poster?: Photo;
  title?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLDivElement>(null);
  const [playerWidth, setPlayerWidth] = useState<number | null>(null);
  const [failedPoster, setFailedPoster] = useState<string>();
  const social = socialUrl(url, true);
  if (!social) return null;

  const { platform, embed } = social;
  const isVideo = video || social.isVideo;
  const isReel = /\/(?:reels?|shorts)\//.test(new URL(social.url).pathname);
  const iframeUrl = embed && new URL(embed);
  if (iframeUrl && playerWidth && platform === "Facebook") iframeUrl.searchParams.set("width", String(playerWidth));
  const label = isVideo ? "Watch video" : "View post";
  const original = <a className="text-link" href={social.url} target="_blank" rel="noopener noreferrer">
    {isVideo ? "Watch" : "Open"} on {platform} ↗
  </a>;
  const cover = poster?.url && poster.url !== failedPoster && (
    <Image src={poster.url} alt="" fill sizes="(max-width:600px) 90vw, 400px"
      onError={() => setFailedPoster(poster.url)} />
  );
  const buttonLabel = title ? label + ": " + title : label;

  return (
    <>
      {cover && (embed ? (
        <button className="update-video-cover" type="button" aria-label={buttonLabel} onClick={show}>
          {cover}<span>▶ {label}</span>
        </button>
      ) : (
        <a className="update-video-cover" aria-label={buttonLabel + " on " + platform} href={social.url} target="_blank" rel="noopener noreferrer">
          {cover}<span>▶ Watch on {platform}</span>
        </a>
      ))}
      {(!cover || embed) && <div className="social-actions">
        {embed && !cover && <button className="button small outline" type="button" aria-label={buttonLabel} onClick={show}>{label}</button>}
        {original}
      </div>}
      {embed && <dialog
        className="social-dialog"
        ref={dialog}
        aria-label={title || platform + (isVideo ? " video" : " post")}
        onClose={() => setPlayerWidth(null)}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="social-dialog-heading">
          <strong>{title || label}</strong>
          <button className="button small outline" type="button" onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        <div className="social-actions">{original}</div>
        <p className="form-note">If this {isVideo ? "video" : "post"} is unavailable here, open it on {platform}.</p>
        <div ref={player} className={"social-player" + (isReel ? " social-reel" : "")}>
        {playerWidth && iframeUrl && <iframe
          src={iframeUrl.href}
          style={platform === "Facebook" || isReel ? { width: playerWidth } : undefined}
          title={platform + (isVideo ? " video player" : " post")}
          allow="encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />}
        </div>
      </dialog>}
    </>
  );

  function show() {
    dialog.current?.showModal();
    const available = player.current?.clientWidth || 500;
    const reelWidth = Math.max(220, Math.floor(window.innerHeight * 0.72 * 9 / 16));
    setPlayerWidth(Math.min(available, isReel ? reelWidth : 500));
  }
}
