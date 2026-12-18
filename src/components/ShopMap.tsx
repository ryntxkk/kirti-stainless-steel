"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";

export function ShopMap({ src }: { src: string }) {
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (visible) frame.current?.scrollIntoView({ block: "nearest" });
  }, [visible]);
  return (
    <div className="visit-note">
      <button
        type="button"
        className="button outline"
        aria-expanded={visible}
        aria-controls="shop-map"
        onClick={() => {
          setLoaded(false);
          setVisible(!visible);
        }}
      >
        <Icon name="pin" />
        {visible ? "Hide map" : "Show shop on Google Maps"}
      </button>
      <div id="shop-map">
        {visible && !loaded && <p role="status">Loading Google Maps…</p>}
        {visible && (
          <iframe
            ref={frame}
            onLoad={() => setLoaded(true)}
            className="map-frame"
            src={src}
            title="Kirti Stainless Steel location"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
      </div>
    </div>
  );
}
