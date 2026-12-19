"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import type { Slide } from "./UpdateMedia";

type Status = "loading" | "ready" | "failed" | "slow";

function EmbeddedPlayer({ item, report }: { item: Slide; report: (state: Status) => void }) {
  const container = useRef<HTMLDivElement>(null);
  const [src, setSrc] = useState("");
  const source = item.source!;
  const reel = item.portrait || /\/(?:reels?|shorts)\//.test(new URL(source.url).pathname);
  useLayoutEffect(() => {
    if (!container.current || !source.embed) return;
    const el = container.current;
    const embed = new URL(source.embed);
    // Set the initial plugin width once. CSS handles rotation without restarting playback.
    // Child layout effects run before the parent dialog is visible.
    const frame = requestAnimationFrame(() => {
      if (source.platform === "Facebook") embed.searchParams.set("width", String(el.clientWidth || 500));
      if (item.kind === "Video" && source.platform !== "Instagram") {
        // Mounted only after a visitor asks to play a video.
        embed.searchParams.set("autoplay", source.platform === "Facebook" ? "true" : "1");
        if (source.platform === "YouTube") {
          embed.searchParams.set("mute", "1");
          embed.searchParams.set("playsinline", "1");
        }
      }
      setSrc(embed.href);
    });
    return () => cancelAnimationFrame(frame);
  }, [source, item.kind]);
  return <div ref={container} className={"viewer-embed " + (reel ? "portrait" : item.kind === "Video" ? "landscape" : "post")}>
    {src && <iframe
      src={src} title={source.platform + " " + item.kind + " · " + item.title}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
      onLoad={() => report("ready")} onError={() => report("failed")}
    />}
  </div>;
}

function PhotoView({ item, zoom, toggle, move, report, retrying }: {
  item: Slide;
  zoom: number;
  retrying: boolean;
  toggle: () => void;
  move: (delta: number) => void;
  report: (state: Status) => void;
}) {
  const pane = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  useLayoutEffect(() => {
    const el = pane.current;
    if (!el) return;
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
  }, [zoom]);
  return <div className={"viewer-photo" + (zoom > 1 ? " magnified" : "")} ref={pane}
    onDoubleClick={toggle}
    onPointerDown={e => {
      if (!e.isPrimary || e.button !== 0) { gesture.current = null; return; }
      const el = e.currentTarget;
      gesture.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop };
      el.setPointerCapture(e.pointerId);
    }}
    onPointerCancel={() => { gesture.current = null; }}
    onPointerMove={e => {
      const start = gesture.current;
      if (!start || zoom === 1 || e.pointerType !== "mouse") return;
      e.currentTarget.scrollLeft = start.left + start.x - e.clientX;
      e.currentTarget.scrollTop = start.top + start.y - e.clientY;
    }}
    onPointerUp={e => {
      const start = gesture.current;
      gesture.current = null;
      if (zoom > 1 || !start) return;
      const dx = e.clientX - start.x;
      if (Math.abs(dx) > Math.max(48, Math.abs(e.clientY - start.y) * 1.5)) move(dx < 0 ? 1 : -1);
    }}>
    <div style={{ width: zoom * 100 + "%", height: zoom * 100 + "%" }}>
      <Image src={item.image!.url} alt={item.image!.alt || item.title}
        fill sizes="(max-width: 760px) 100vw, 1120px" unoptimized={retrying} draggable={false} loading="eager"
        onLoad={() => report("ready")} onError={() => report("failed")} />
    </div>
  </div>;
}

function ViewerSlide({ item, move, position, total, close }: {
  item: Slide;
  move: (delta: number) => void;
  position: number;
  total: number;
  close: () => void;
}) {
  const [status, setStatus] = useState<Status>("loading");
  const [zoom, setZoom] = useState(1);
  const [attempt, setAttempt] = useState(0);
  const photo = item.kind === "Photo";
  const { source, preview } = item;
  const hasMedia = photo || preview || source?.embed;
  const busy = hasMedia && status === "loading";
  const toggle = () => setZoom(z => z === 1 ? 2 : 1);
  function retry() {
    setStatus("loading");
    setAttempt(n => n + 1);
  }
  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => setStatus(state => state === "loading" ? "slow" : state), 9000);
    return () => clearTimeout(timer);
  }, [busy, attempt]);
  const stage = (
    <div className="viewer-stage" key={attempt}>
      {photo ? <PhotoView item={item} zoom={zoom} retrying={attempt > 0} toggle={toggle} move={move} report={setStatus} />
        : preview ? <video src={preview} controls muted autoPlay playsInline
            aria-label={item.title} onLoadedData={() => setStatus("ready")}
            onError={() => setStatus("failed")} />
        : source?.embed ? <EmbeddedPlayer item={item} report={setStatus} />
        : <div className="viewer-note">
            <p>{item.caption || item.title}</p>
            {source && <a href={source.url} target="_blank" rel="noopener noreferrer">
              Open on {source.platform} ↗
            </a>}
          </div>}
      {busy && <span role="status" className="viewer-loading">Loading {item.kind.toLowerCase()}…</span>}
      {status === "failed" && <div role="status" className="viewer-failed">
        <p>This {item.kind.toLowerCase()} couldn’t load.</p>
        <button type="button" onClick={retry}>Try again</button>
      </div>}
    </div>
  );
  return <>
    <div className="viewer-top">
      <strong aria-live="polite">{item.title}</strong>
      <button type="button" className="viewer-close" aria-label="Close viewer" onClick={close}>
        <Icon name="close" size={24} />
      </button>
    </div>
    {stage}
    <div className="viewer-bottom">
      {status === "slow" && <span role="status" className="viewer-slow">Taking longer than usual. Try again.</span>}
      <div className="viewer-controls">
        {total > 1 && <div className="viewer-pagination">
          <button type="button" aria-label="Previous update" onClick={() => move(-1)}><Icon name="prev" /></button>
          <span aria-live="polite">{position} / {total}</span>
          <button type="button" aria-label="Next update" onClick={() => move(1)}><Icon name="next" /></button>
        </div>}
        {photo && status === "ready" && <button type="button" aria-label={zoom === 1 ? "Zoom in" : "Zoom out"}
          className="viewer-zoom" onClick={toggle}>
          <Icon name={zoom === 1 ? "zoom-in" : "zoom-out"} /><span>{zoom}×</span>
        </button>}
        {/* A cross-origin frame can fire load even when the provider blocks playback. */}
        {(!!source?.embed && !photo && !preview || status === "slow") &&
          <button type="button" aria-label="Reload media" title="Reload media" onClick={retry}><Icon name="retry" /></button>}
        {source && <a className="viewer-original" aria-label={(preview ? "Full video on " : "Open on ") + source.platform} href={source.url} target="_blank" rel="noopener noreferrer">
          <span>{preview ? "Full video on " : "Open on "}</span>{source.platform}<Icon name="external" size={17} />
        </a>}
      </div>
    </div>
  </>;
}

export function MediaViewer({ slides, start, onDismiss }: {
  slides: Slide[];
  start: number;
  onDismiss: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(start);
  const navFocus = useRef("");
  const move = (delta: number) => {
    navFocus.current = document.activeElement?.closest(".viewer-pagination button")?.getAttribute("aria-label") || "";
    setIndex(i => (i + delta + slides.length) % slides.length);
  };
  useLayoutEffect(() => {
    for (const el of document.querySelectorAll("video")) {
      if (!dialog.current?.contains(el)) el.pause();
    }
    const el = dialog.current!;
    el.showModal();
    // Chrome can suppress the synthetic click on the first tap after a fling.
    // Handle completed taps on our buttons, leaving native player controls alone.
    function tap(event: TouchEvent) {
      if (!event.cancelable || event.touches.length || event.changedTouches.length !== 1) return;
      const button = event.target instanceof Element && event.target.closest("button");
      if (!button) return;
      const { clientX, clientY } = event.changedTouches[0];
      if (!button.contains(document.elementFromPoint(clientX, clientY))) return;
      event.preventDefault();
      button.click();
    }
    el.addEventListener("touchend", tap, { passive: false });
    return () => el.removeEventListener("touchend", tap);
  }, []);
  useLayoutEffect(() => {
    // The previous slide's controls and media were removed together.
    const selector = navFocus.current ? '[aria-label="' + navFocus.current + '"]' : ".viewer-close";
    dialog.current?.querySelector<HTMLButtonElement>(selector)?.focus({ preventScroll: true });
  }, [index]);
  return <dialog ref={dialog} aria-label="Shop media viewer" className="media-viewer" onClose={onDismiss}
    onClick={e => {
      if (e.target === e.currentTarget) dialog.current?.close();
    }}
    onKeyDown={e => {
      if (e.target instanceof HTMLVideoElement || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      move(e.key === "ArrowLeft" ? -1 : 1);
    }}>
    <ViewerSlide key={index} item={slides[index]} position={index + 1} total={slides.length}
      move={move} close={() => dialog.current?.close()} />
  </dialog>;
}
