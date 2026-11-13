import Link from "@/components/Link";
import Image from "next/image";
import type { Update, Settings } from "@/lib/types";
import { phoneLink, whatsappLink } from "@/lib/catalog";
import { Icon } from "./Icons";
import { SocialEmbed } from "./SocialEmbed";
export function UpdateCard({
  update: u,
  compact = false,
}: {
  update: Update;
  compact?: boolean;
}) {
  return (
    <article className="update-card">
      {u.image?.url && (
        <div className="update-photo">
          <Image
            src={u.image.url}
            alt={u.image.alt}
            fill
            sizes="(max-width:600px) 90vw, 400px"
          />
        </div>
      )}
      <time className="update-date" dateTime={u.publishedAt}>
        {new Intl.DateTimeFormat("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "Asia/Kolkata",
        }).format(new Date(u.publishedAt))}
      </time>
      <h3>
        <Link href={"/updates/" + u.slug}>{u.title}</Link>
      </h3>
      {u.caption && <p>{u.caption}</p>}
      {u.link &&
        (compact ? (
          <Link className="text-link" href={"/updates/" + u.slug}>
            View update <Icon name="arrow" size={16} />
          </Link>
        ) : (
          <SocialEmbed url={u.link} />
        ))}
    </article>
  );
}
export function RecentUpdates({
  updates,
  settings: s,
}: {
  updates: Update[];
  settings: Settings;
}) {
  return (
    <aside className="home-sidebar" aria-label="Recent updates and contact">
      <div className="sidebar-box">
        <div className="sidebar-title">
          <h2>Recent updates</h2>
          <span className="live-dot" aria-hidden />
        </div>
        <div className="updates-list">
          {updates.length ? (
            updates
              .slice(0, 5)
              .map((u) => <UpdateCard key={u._id} update={u} compact />)
          ) : (
            <div className="sidebar-empty">
              <span className="empty-mark">↗</span>
              <h3>From our shop, soon.</h3>
              <p>
                New arrivals, work in progress and everyday updates will appear
                here.
              </p>
            </div>
          )}
        </div>
        {!updates.length && s.facebookUrl && (
          <SocialEmbed url={s.facebookUrl} page />
        )}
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
