"use client";

import { useEffect, useState } from "react";
import { recentUpdates } from "@/lib/update-utils";
import Link from "./Link";
import type { Update, Settings } from "@/lib/types";
import { phoneLink, whatsappLink } from "@/lib/catalog";
import { Icon } from "./Icons";
import { UpdateMedia, type MediaItem } from "./UpdateMedia";

type FeedProps = {
  updates: Update[];
  initialTime: number;
  initialError: boolean;
};

function useFeed({ updates, initialTime, initialError }: FeedProps, path: string) {
  const [now, setNow] = useState(initialTime);
  const [feed, setFeed] = useState(updates);
  const [failed, setFailed] = useState(initialError);
  useEffect(() => {
    setFeed(updates);
    setFailed(initialError);
    let lastRefresh = initialTime;
    let pending: AbortController | undefined;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const tick = async () => {
      if (document.visibilityState !== "visible") return;
      const current = Date.now();
      setNow(current);
      if (pending || Math.abs(current - lastRefresh) < 60_000) return;
      lastRefresh = current;
      const request = new AbortController();
      pending = request;
      timeout = setTimeout(() => {
        request.abort();
        setFailed(true);
      }, 12_000);
      try {
        const response = await fetch(path, { cache: "no-store", signal: request.signal });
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
      clearTimeout(timeout);
      pending?.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [initialTime, updates, initialError, path]);
  return { feed, now, failed };
}

export function UpdatesFeed({ highlights, ...props }: FeedProps & { highlights: MediaItem[] }) {
  const { feed, failed, now } = useFeed(props, "/api/updates?view=latest");
  return <>
    {failed && <p className="feed-notice" role="status">
      {feed.length ? "We couldn’t refresh these posts. We’ll try again shortly."
        : "We couldn’t load new posts. Here are a few highlights from our gallery."}
    </p>}
    <UpdateMedia items={feed.length ? feed : highlights} now={now} />
  </>;
}

export function RecentUpdates({ settings: s, ...props }: FeedProps & {
  settings: Pick<Settings, "phone" | "whatsapp" | "facebookUrl">;
}) {
  const { feed, now, failed } = useFeed(props, "/api/updates");
  const recent = recentUpdates(feed, now);
  return (
    <aside className="home-sidebar" aria-label="Recent updates and contact">
      <div className="sidebar-box">
        <div className="sidebar-title">
          <h2>Recent updates</h2>
          <span className="recent-window">Last 24 hours</span>
        </div>
        <div className="updates-list">
          <UpdateMedia mode="compact" items={recent} now={now} />
          {!recent.length && (failed ? (
            <p className="notice">We couldn’t refresh the latest posts. We’ll try again shortly.</p>
          ) : (
            <div className="sidebar-empty">
              <span className="empty-mark">↗</span>
              <h3>Explore earlier updates.</h3>
              <p>
                New photos and videos appear here for 24 hours. You can still browse earlier posts.
              </p>
            </div>
          ))}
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
