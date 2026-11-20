import photos from "@/data/shop-photos.json";
import type { Photo } from "./types";
export const shopPhotos = photos;
export const shopFront = photos.find(p => p._id === "shop-front")!.image;
const groups: Record<string,string[]> = {
  "railings-and-balcony": ["glass-balcony", "curved-balcony", "straight-balcony"],
  "balcony-railing": ["curved-balcony", "diamond-balcony", "straight-balcony", "glass-balcony"],
  "glass-railing": ["glass-balcony"], "ss-glass-railing": ["glass-balcony"],
  "steel-railings": ["straight-balcony", "diamond-balcony", "curved-balcony"],
  "balcony-grills": ["diamond-balcony", "straight-balcony"],
  "balusters-and-master-pillars": ["laser-balusters", "steel-balusters", "acrylic-balusters"],
  "balusters": ["laser-balusters", "steel-balusters", "acrylic-balusters", "colour-balusters"],
  "square-baluster-with-laser-printing": ["laser-balusters"],
  "standard-baluster": ["steel-balusters"], "acrylic-baluster": ["acrylic-balusters"],
  "color-baluster": ["colour-balusters", "acrylic-balusters"],
  "gates-doors-and-windows": ["decorative-gate", "steel-door", "wave-window-grill"],
  "ss-gate": ["decorative-gate"], "metal-gate": ["decorative-gate"],
  "door": ["steel-door"], "window-grill": ["wave-window-grill", "floral-window-grill", "arched-window-grill"]
};
export function categoryPhotos(slug: string): Photo[] {
  const stillIds = ["staircase-railing","glass-railing","ss-glass-railing","railings-and-balcony"].includes(slug) ? ["mbToqUoRcGE", "66jSKhUBhYU", "eLRtlH-OCqE"] : [];
  const stills = stillIds.flatMap(id => { const v=shopVideos.find(v=>v.id===id); return v ? [{url:v.poster,alt:v.title+" — frame from the shop video"}] : []; });
  return [...stills, ...(groups[slug] || []).flatMap(id => { const p=photos.find(p=>p._id===id); return p ? [p.image] : []; })];
}
export const shopVideos = [
  {id:"eLRtlH-OCqE",title:"304 steel & glass stair railing",categories:["staircase-railing","glass-railing","ss-glass-railing"]},
  {id:"mbToqUoRcGE",title:"Rose-gold glass stair railing",categories:["staircase-railing","glass-railing","ss-glass-railing"]},
  {id:"66jSKhUBhYU",title:"Golden-finish glass railing",categories:["staircase-railing","glass-railing","ss-glass-railing"]},
  {id:"uPgqOdBtSoI",title:"Decorative stainless steel stair railing",categories:["staircase-railing","steel-railings"]}
].map(v=>({...v,url:"https://www.youtube.com/shorts/"+v.id,poster:"/images/video-posters/"+v.id+".webp",preview:"/videos/"+v.id+".mp4"}));
