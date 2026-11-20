"use client";
import Image from "next/image";
import { useState } from "react";
import { shopVideos } from "@/lib/shop-media";
function VideoCard({video:v}:{video:(typeof shopVideos)[number]}) {
  const [loaded,setLoaded]=useState(false);
  return <article className="video-card">
    <div className="video-player local-preview">
      {loaded ? <video onPlay={(event) => { const current = event.currentTarget; document.querySelectorAll("video").forEach(video => { if (video !== current) video.pause(); }); }} controls autoPlay muted playsInline preload="metadata" poster={v.poster} aria-label={v.title}><source src={v.preview} type="video/mp4" />Your browser does not support this video. Use the YouTube link below.</video> :
      <button type="button" aria-label={"Play preview: "+v.title} onClick={()=>setLoaded(true)}><Image src={v.poster} alt={v.title+" video preview"} fill sizes="(max-width:600px) 224px, (max-width:1000px) 30vw, 250px" /><span className="video-preview-label">▶ Play preview</span></button>}
    </div>
    <h3>{v.title}</h3><p className="form-note">{loaded ? "15-second preview. Tap the speaker for sound, or watch the full video on YouTube." : "15-second preview · loads only when you tap."}</p>
    <a className="text-link" href={v.url} target="_blank" rel="noopener noreferrer">Full video on YouTube</a>
  </article>;
}
export function VideoShowcase({videos=shopVideos}: {videos?: typeof shopVideos}) {
  return <section className="section video-showcase"><p className="eyebrow">FROM OUR SHOP</p><h2>See the details in motion.</h2><p>Tap a preview to play. Use the controls to pause, turn on sound or open full screen.</p><div className="video-grid">{videos.map(v=><VideoCard video={v} key={v.id} />)}</div></section>;
}
