"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Photo } from "@/lib/types";
import { Icon } from "./Icons";
import { SteelArt } from "./SteelArt";

function PhotoControls({ index, count, navigate }: {
  index: number;
  count: number;
  navigate: (index: number) => void;
}) {
  return (
    <div className="gallery-controls">
      <button type="button" aria-label="Previous photo" disabled={index === 0} onClick={() => navigate(index - 1)}>
        <Icon name="arrow" />
      </button>
      <span className="gallery-hint" aria-live="polite">{index + 1} of {count}</span>
      <button type="button" aria-label="Next photo" disabled={index === count - 1} onClick={() => navigate(index + 1)}>
        <Icon name="arrow" />
      </button>
    </div>
  );
}

export function ProductGallery({ images, sizes = "(max-width:850px) 90vw, 50vw" }: { images: Photo[]; sizes?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  if (!images?.length)
    return (
      <div className="card-media">
        <SteelArt />
      </div>
    );
  const count = images.length;
  const zoomed = selected === null ? null : images[selected];
  function navigate(index: number) {
    if (index < 0 || index >= count || count < 2) return;
    if (dialog.current?.open) setSelected(index);
    const row = strip.current;
    if (row) row.scrollLeft = index * (row.scrollWidth - row.clientWidth) / (count - 1);
    setCurrent(index);
  }
  return (
    <div className="product-gallery">
      <div className="gallery-strip" ref={strip} onScroll={({ currentTarget: row }) => {
        const width = row.scrollWidth - row.clientWidth;
        if (count > 1 && width > 0) {
          const index = Math.round(row.scrollLeft * (count - 1) / width);
          setCurrent(Math.max(0, Math.min(count - 1, index)));
        }
      }}>
        {images.map((img, i) => (
          <button
            key={img.url + i}
            type="button"
            aria-label={"Enlarge image " + (i + 1) + ": " + img.alt}
            onClick={() => {
              setSelected(i);
              dialog.current?.showModal();
            }}
          >
            <Image
              src={img.url}
              alt={img.alt}
              fill
              sizes={sizes}
              loading="lazy"
            />
          </button>
        ))}
      </div>
      {count > 1 && <PhotoControls index={current} count={count} navigate={navigate} />}
      <p className="gallery-hint">{count > 1 ? "Swipe to see more · " : ""}Tap a photo to enlarge</p>
      <dialog
        ref={dialog}
        className="zoom-dialog"
        onClose={() => setSelected(null)}
        onKeyDown={(event) => {
          if (selected === null || count < 2) return;
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          navigate(selected + (event.key === "ArrowLeft" ? -1 : 1));
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        aria-label="Enlarged product photo"
      >
        <button
          type="button"
          className="icon-button"
          autoFocus
          aria-label="Close enlarged photo"
          onClick={() => dialog.current?.close()}
        >
          <Icon name="close" />
        </button>
        {count > 1 && selected !== null && <PhotoControls index={selected} count={count} navigate={navigate} />}
        {zoomed && <div className="zoom-image">
          <Image
            src={zoomed.url}
            alt={zoomed.alt}
            fill
            sizes="(max-width:1052px) 95vw, 1000px"
          />
        </div>}
      </dialog>
    </div>
  );
}
