"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Photo } from "@/lib/types";
import { Icon } from "./Icons";
import { SteelArt } from "./SteelArt";
export function ProductGallery({ images, sizes = "(max-width:850px) 90vw, 50vw" }: { images: Photo[]; sizes?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  if (!images?.length)
    return (
      <div className="card-media">
        <SteelArt />
      </div>
    );
  return (
    <div className="product-gallery">
      <div className="gallery-strip">
        {images.map((img, i) => (
          <button
            key={img.url}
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
      <p className="gallery-hint">
        {images.length > 1 ? "Swipe to see more · " : ""}Tap a photo to enlarge · {images.length} photo
        {images.length === 1 ? "" : "s"}
      </p>
      <dialog
        ref={dialog}
        className="zoom-dialog"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        aria-label="Enlarged product photo"
      >
        <button
          className="icon-button"
          autoFocus
          aria-label="Close enlarged photo"
          onClick={() => dialog.current?.close()}
        >
          <Icon name="close" />
        </button>
        <div className="zoom-image">
          <Image
            src={images[selected].url}
            alt={images[selected].alt}
            fill
            sizes="95vw"
          />
        </div>
      </dialog>
    </div>
  );
}
