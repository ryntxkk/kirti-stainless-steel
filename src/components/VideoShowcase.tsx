"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { shopVideos } from "@/lib/shop-media";
function VideoCard({video:v}:{video:(typeof shopVideos)[number]}) {
  const player = useRef<HTMLVideoElement>(null);
  const [loaded,setLoaded] = useState(false);
  const [message,setMessage] = useState("");
  function start() {
    const video = player.current;
    if (!video) return;
    setLoaded(true);
    setMessage("");
    // Keep play() in the original tap event; mobile browsers may block later autoplay.
    if (!video.getAttribute("src") || video.error) {
      video.src = v.preview;
      video.muted = true;
    }
    video.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setMessage("Playback did not start. Tap Retry, or use the player’s play button.");
    });
  }
  return <article className="video-card">
    <div className="video-player local-preview">
      <video ref={player} controls={loaded} muted playsInline preload="none" poster={v.poster} aria-label={v.title}
        onPlay={(event) => {setMessage(""); const current=event.currentTarget; document.querySelectorAll("video").forEach(video=>{if(video!==current)video.pause();});}}
        onError={()=>setMessage("The preview could not load. Check your connection and tap Retry, or open the full video below.")}
      >Your browser does not support this video. Use the YouTube link below.</video>
      {!loaded && <button className="video-start" type="button" aria-label={"Play preview: "+v.title} onClick={start}><Image src={v.poster} alt={v.title+" video preview"} fill sizes="(max-width:600px) 224px, (max-width:1000px) 30vw, 250px" /><span className="video-preview-label">▶ Play preview</span></button>}
    </div>
    <h3>{v.title}</h3>
    {message && <div className="video-retry"><p role="status">{message}</p><button type="button" className="button small outline" onClick={start}>Retry preview</button></div>}
    <p className="form-note">{loaded ? "15-second preview. Tap the speaker for sound, or watch the full video on YouTube." : "15-second preview · loads only when you tap."}</p>
    <a className="text-link" href={v.url} target="_blank" rel="noopener noreferrer">Full video on YouTube</a>
  </article>;
}
export function VideoShowcase({videos=shopVideos}: {videos?: typeof shopVideos}) {
  return <section className="section video-showcase"><p className="eyebrow">FROM OUR SHOP</p><h2>See the details in motion.</h2><p>Tap a preview to play. Use the controls to pause, turn on sound or open full screen.</p><div className="video-grid">{videos.map(v=><VideoCard video={v} key={v.id} />)}</div></section>;
}
