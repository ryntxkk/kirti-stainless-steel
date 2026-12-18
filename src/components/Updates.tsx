"use client";
import { useEffect, useState } from "react";
import { recentUpdates, relativeUpdateTime, shortUpdateTitle } from "@/lib/update-utils";
import Link from "@/components/Link";
import { ProductGallery } from "./ProductGallery";
import type { Update, Settings } from "@/lib/types";
import { phoneLink, whatsappLink } from "@/lib/catalog";
import { Icon } from "./Icons";
import { SocialEmbed } from "./SocialEmbed";
import { socialUrl } from "@/lib/social";
export function UpdateCard({
  update: u,
  compact = false,
  now,
  detail = false,
}: {
  update: Update;
  compact?: boolean;
  now?: number;
  detail?: boolean;
}) {
  const social = u.link && socialUrl(u.link, true);
  const showVideo = !!social && (u.mediaType === "video" || social.isVideo);
  return (
    <article className="update-card">
      {!showVideo && u.image?.url && (
        <ProductGallery images={[u.image]} sizes="(max-width:600px) 90vw, 400px" />
      )}
      {showVideo && social && <SocialEmbed url={social.url} video poster={u.image} title={u.title} />}
      <time className="update-date" dateTime={u.publishedAt}>
        {now ? relativeUpdateTime(u.publishedAt, now) : new Intl.DateTimeFormat("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "Asia/Kolkata",
        }).format(new Date(u.publishedAt))}
      </time>
      {!detail && <h3><Link href={"/updates/" + u.slug}>{shortUpdateTitle(u.title)}</Link></h3>}
      {detail && u.caption && <p className="update-caption">{u.caption}</p>}
      {compact && !showVideo && (u.image?.url || !social) && <Link className="text-link" href={"/updates/" + u.slug}>
        View update <Icon name="arrow" size={16} />
      </Link>}
      {(!compact || !u.image?.url) && !showVideo && social && (
        u.image?.url
          ? <a className="text-link" href={social.url} target="_blank" rel="noopener noreferrer">Original on {social.platform} ↗</a>
          : <SocialEmbed url={social.url} title={u.title} />
      )}
    </article>
  );
}
export function RecentUpdates({
  updates,
  settings: s,
  initialError,
  initialTime,
}: {
  updates: Update[];
  settings: Pick<Settings, "phone" | "whatsapp" | "facebookUrl">;
  initialTime: number;
  initialError: boolean;
}) {
  const [now, setNow] = useState(initialTime);
  const [feed, setFeed] = useState(updates);
  const [failed, setFailed] = useState(initialError);
  useEffect(() => {
    setFeed(updates);
    setFailed(initialError);
    let lastRefresh = initialTime;
    let pending: AbortController | undefined;
    const tick = async () => {
      if (document.visibilityState !== "visible") return;
      const current = Date.now();
      setNow(current);
      if (pending || Math.abs(current - lastRefresh) < 60_000) return;
      lastRefresh = current;
      const request = new AbortController();
      pending = request;
      const timeout = setTimeout(() => {
        request.abort();
        setFailed(true);
      }, 12_000);
      try {
        const response = await fetch("/api/updates", { cache: "no-store", signal: request.signal });
        if (!response.ok) throw new Error("Updates unavailable");
        const data = await response.json();
        if (!Array.isArray(data.updates)) throw new Error("Updates unavailable");
        if (!request.signal.aborted) {
          setFeed(data.updates);
          setFailed(false);
        }
      } catch {
        // Keep the last successful response; its cards still expire locally.
        if (!request.signal.aborted) setFailed(true);
      } finally {
        clearTimeout(timeout);
        pending = undefined;
      }
    };
    tick();
    const timer = setInterval(tick, 15000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      pending?.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [initialTime, updates, initialError]);
  const recent = recentUpdates(feed, now);
  return (
    <aside className="home-sidebar" aria-label="Recent updates and contact">
      <div className="sidebar-box">
        <div className="sidebar-title">
          <h2>Recent updates</h2>
          <span className="recent-window">Last 24 hours</span>
        </div>
        <div className="updates-list">
          {recent.length ? (
            recent.map((u) => <UpdateCard key={u._id} update={u} compact now={now} />)
          ) : failed ? (
            <p className="notice">We couldn’t refresh the latest posts. We’ll try again shortly.</p>
          ) : (
            <div className="sidebar-empty">
              <span className="empty-mark">↗</span>
              <h3>Explore earlier updates.</h3>
              <p>
                New photos and videos appear here for 24 hours. You can still browse earlier posts.
              </p>
            </div>
          )}
        </div>
        {!recent.length && s.facebookUrl && <a className="text-link" href={s.facebookUrl} target="_blank" rel="noopener noreferrer">Visit our Facebook page</a>}
        <div className="sidebar-foot">
          <Link className="text-link" href="/updates">
            View latest updates <Icon name="arrow" size={16} />
          </Link>
        </div>
      </div>
      <div className="contact-box">
        <p className="eyebrow">HAVE SOMETHING IN MIND?</p>
        <h3>
          Let’s find the
          <br />
          right fit.
        </h3>
        <p>Share your product, size or design. We’ll take it from there.</p>
        <a
          className="button light"
          href={whatsappLink(s.whatsapp) || "/contact"}
        >
          <Icon name="whatsapp" />
          {s.whatsapp ? "Enquire on WhatsApp" : "Send an enquiry"}
        </a>
        {phoneLink(s.phone) && (
          <a className="button outline" href={phoneLink(s.phone)!}>
            <Icon name="phone" />
            Call our team
          </a>
        )}
      </div>
    </aside>
  );
}
