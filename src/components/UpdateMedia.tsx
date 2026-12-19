"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Update } from "@/lib/types";
import { relativeUpdateTime, shortUpdateTitle } from "@/lib/update-utils";
import { socialUrl } from "@/lib/social";
import Link from "./Link";
import { Icon } from "./Icons";
import { MediaViewer } from "./MediaViewer";

export type MediaItem = Omit<Update, "publishedAt" | "slug"> & {
  publishedAt?: string;
  slug?: string;
  preview?: string;
};
export type MediaMode = "feed" | "compact" | "detail" | "inline";
type Filter = "All" | "Video" | "Photo";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata",
});

function describe(item: MediaItem) {
  const source = item.link ? socialUrl(item.link, true, item.mediaType === "video") : null;
  const kind = item.preview || source?.isVideo ? "Video" : item.image?.url ? "Photo" : "Post";
  return { ...item, source, kind } as const;
}
export type Slide = ReturnType<typeof describe> & { portrait?: boolean };

function Card({ item, mode, now, open, first }: {
  item: Slide;
  mode: MediaMode;
  now?: number;
  open: () => void;
  first: boolean;
}) {
  const [failedUrl, setFailedUrl] = useState("");
  const { source, image, kind, slug, publishedAt, preview } = item;
  const title = shortUpdateTitle(item.title);
  const video = kind === "Video";
  const photo = kind === "Photo";
  const available = image?.url && failedUrl !== image.url;
  const photoCount = photo ? item.album?.length ?? 1 : 0;
  const action = photoCount > 1 ? "View " + photoCount + " photos" : video ? "Play video" : photo ? "Enlarge photo" : "Read post";
  const href = slug ? "/updates/" + encodeURIComponent(slug) : null;
  const externalOnly = source && !preview && !source.embed && !photo;
  const thumbnail = (
    <>
      {available && image && <Image
        src={image.url} alt={image.alt || title} fill
        loading={first && mode !== "compact" ? "eager" : "lazy"}
        className={preview ? "clip-poster" : undefined}
        sizes={mode === "compact" ? "300px" : mode === "detail"
          ? "(max-width: 760px) 94vw, 720px"
          : "(max-width: 620px) 92vw, (max-width: 950px) 44vw, 420px"}
        onError={() => setFailedUrl(image.url)}
      />}
      {!available && <span className="post-fallback">
        <Icon name={photo ? "photo" : video ? "video" : "post"} size={32} />
        {photo ? "Open photo" : video ? "Watch video" : "Read update"}
      </span>}
      {available && <span className={video ? "post-play" : "post-expand"}>
        <Icon name={video ? "play" : "expand"} size={video ? 23 : 19} />
      </span>}
      <span className="post-type">
        <Icon name={video ? "video" : photo ? "photo" : "post"} size={15} />
        {preview ? "15s clip" : photoCount > 1 ? photoCount + " photos" : kind}
      </span>
    </>
  );
  const original = source && (
    <a className="post-original" href={source.url} target="_blank" rel="noopener noreferrer">
      {source.platform}<Icon name="external" size={15} />
    </a>
  );
  if (mode === "inline") return <div className="post-inline">
    {!externalOnly && <button type="button" className="button outline" onClick={open}>
      <Icon name={video ? "play" : "post"} size={16} />{action}
    </button>}
    {original}
  </div>;
  return <article className="post-card">
    {externalOnly ? (
      <a className="post-cover" aria-label={"Open on " + source.platform + ": " + title}
        href={source.url} target="_blank" rel="noopener noreferrer">{thumbnail}</a>
    ) : (mode !== "detail" || source || image?.url) && (
      <button type="button" className="post-cover" aria-label={action + ": " + title}
        aria-haspopup="dialog" onClick={open}>{thumbnail}</button>
    )}
    <div className="post-copy">
      <div className="post-meta">
        {publishedAt
          ? <time dateTime={publishedAt}>{now ? relativeUpdateTime(publishedAt, now) : dateFormat.format(new Date(publishedAt))}</time>
          : <span>From our gallery</span>}
        {original}
      </div>
      {mode !== "detail" && <h3>
        {href ? <Link href={href}>{title}</Link> : <button type="button" onClick={open}>{title}</button>}
      </h3>}
      {mode === "detail" && item.caption && <p className="update-caption">{item.caption}</p>}
    </div>
  </article>;
}

export function UpdateMedia({ items, mode = "feed", now }: {
  items: MediaItem[];
  mode?: MediaMode;
  now?: number;
}) {
  const grid = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<Filter>("All");
  // An incoming post must never replace the video or photo being viewed.
  const [active, setActive] = useState<{ slides: Slide[]; index: number } | null>(null);
  const slides = items.map(describe);
  const kinds = new Set(slides.map(item => item.kind));
  const showFilter = mode === "feed" && kinds.size > 1;
  const selected = showFilter && (filter === "All" || kinds.has(filter)) ? filter : "All";
  const visible = selected === "All" ? slides : slides.filter(item => item.kind === selected);
  function openItem(selectedItem: Slide) {
    // Expand an album only after a click. The feed stays one card per post.
    const slides = visible.flatMap<Slide>((item, index) => {
      if (item.kind === "Video") {
        // Some vertical Facebook clips use ordinary /watch or /videos links.
        const cover = grid.current?.children[index]?.querySelector("img");
        return [{ ...item, portrait: !!cover && cover.naturalHeight > 1.2 * cover.naturalWidth }];
      }
      if (item.kind !== "Photo" || !item.album?.length) return [item];
      const album = item.album;
      return album.map((image, position) => ({
        ...item,
        image,
        title: "Photo " + (position + 1) + " of " + album.length + " · " + item.title,
      }));
    });
    setActive({ slides, index: slides.findIndex(slide => slide._id === selectedItem._id) });
  }
  return <>
    {showFilter && <div className="post-tools">
      <div role="group" aria-label="Filter updates" className="post-filter">
        {(["All", "Video", "Photo"] as const).map(name => (name === "All" || kinds.has(name)) &&
          <button type="button" key={name} aria-pressed={selected === name}
            onClick={() => setFilter(name)}>
            {name !== "All" && <Icon name={name === "Photo" ? "photo" : "video"} size={17} />}
            {name === "All" ? "All" : name + "s"}
          </button>)}
      </div>
      <span role="status">{visible.length} {visible.length === 1 ? "item" : "items"}</span>
    </div>}
    {visible.length > 0 && <div ref={grid} className={"post-grid post-grid-" + mode}>
      {visible.map((item, index) => <Card key={item._id} item={item} mode={mode} now={now}
        first={index === 0} open={() => openItem(item)} />)}
    </div>}
    {active && <MediaViewer slides={active.slides} start={active.index} onDismiss={() => setActive(null)} />}
  </>;
}
