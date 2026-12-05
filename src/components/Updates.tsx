"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { visibleShopUpdates, recentUpdates, relativeUpdateTime, shortUpdateTitle } from "@/lib/update-utils";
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
  const video = u.mediaType === "video" || (social && (social.platform === "YouTube" || social.embed?.includes("/plugins/video.php")));
  const showVideo = !compact && !!video && !!social;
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
      {compact && <Link className="text-link" href={"/updates/" + u.slug}>
        View update <Icon name="arrow" size={16} />
      </Link>}
      {!compact && !showVideo && social && (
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
  initialTime,
}: {
  updates: Update[];
  settings: Settings;
  initialTime: number;
}) {
  const [now, setNow] = useState(initialTime);
  const router = useRouter();
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const refresh = () => { tick(); if(document.visibilityState === "visible") router.refresh(); };
    tick();
    const timer = setInterval(tick, 15000);
    const reload = setInterval(refresh, 60000);
    document.addEventListener("visibilitychange", refresh);
    return () => {clearInterval(timer);clearInterval(reload);document.removeEventListener("visibilitychange",refresh);};
  }, [router]);
  const recent = recentUpdates(visibleShopUpdates(updates), now);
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
          ) : (
            <div className="sidebar-empty">
              <span className="empty-mark">↗</span>
              <h3>All caught up.</h3>
              <p>
                New photos and videos from the last 24 hours appear here. Browse all updates for earlier posts.
              </p>
            </div>
          )}
        </div>
        {!recent.length && s.facebookUrl && <a className="text-link" href={s.facebookUrl} target="_blank" rel="noopener noreferrer">Visit our Facebook page</a>}
        <div className="sidebar-foot">
          <Link className="text-link" href="/updates">
            View all updates <Icon name="arrow" size={16} />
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
