"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import type { Photo } from "@/lib/types";

// Project the rings of a fluted pillar around its vertical axis.
function Pillar({ angle }: { angle: number }) {
  const profile = [[0,39],[8,39],[11,32],[18,32],[22,20],[60,14],[100,16],[127,24],[153,29],[177,24],[208,15],[235,14],[239,23],[248,23],[251,15],[258,20],[271,25],[285,20],[295,5],[296,0]];
  const sides = 32;
  function point(height:number, radius:number, side:number) {
    const phase = side * Math.PI * 2 / sides;
    const theta = phase + angle * Math.PI / 180;
    const r = radius * (height > 60 && height < 209 ? 1 + .09 * Math.cos(phase * 8 + height / 45) : 1);
    return [150 + r * Math.cos(theta), 322 - height + r * Math.sin(theta) * .18, r * Math.sin(theta)];
  }
  const faces = profile.slice(1).flatMap(([h,r], row) => Array.from({length:sides}, (_,i) => {
    const [prevH,prevR] = profile[row];
    const pts = [point(prevH,prevR,i),point(prevH,prevR,i+1),point(h,r,i+1),point(h,r,i)];
    const normal = (i+.5)*2*Math.PI/sides + angle*Math.PI/180;
    const light = Math.round(48 + 170*Math.pow(Math.abs(Math.cos(normal*2-.5)),3));
    const copper = row===2 || row===13;
    const fill = copper ? "rgb("+[light+32,light*.78,light*.54]+")" : "rgb("+[light,light+14,light+28]+")";
    return {depth:pts.reduce((v,p)=>v+p[2],0),points:pts.map(p=>p.slice(0,2).join(",")).join(" "),fill};
  })).sort((a,b)=>a.depth-b.depth);
  return <svg viewBox="0 0 300 350" role="img" aria-label="Fluted stainless steel master pillar with copper collars"><ellipse cx="150" cy="325" rx="54" ry="9" fill="#101c32"/>{faces.map((f,i)=><polygon key={i} points={f.points} fill={f.fill} stroke={f.fill} strokeWidth=".5"/>)}</svg>;
}

export function SpinViewer({ frames, title = "Master pillar" }: { frames?: Photo[]; title?: string }) {
  const modal = useRef<HTMLDialogElement>(null);
  const drag = useRef<{x:number;angle:number}|null>(null);
  const [active,setActive] = useState(false);
  const [angle,setAngle] = useState(0);
  const turn = (n:number) => setAngle(((Math.round(n)%360)+360)%360);
  const frame = frames?.[Math.round(angle * frames.length / 360) % frames.length];
  return <><button type="button" className="spin-launch" onClick={()=>{setAngle(0);setActive(true);modal.current?.showModal();}}>View in 360°</button>
    <dialog ref={modal} className="spin-dialog" aria-label={title+" 360 degree view"} onClose={()=>{drag.current=null;setActive(false);}}>
      {active && <><header><strong>{title}</strong><button autoFocus onClick={()=>modal.current?.close()}>Close</button></header>
      <div className="spin-stage" onPointerDown={e=>{drag.current={x:e.clientX,angle};e.currentTarget.setPointerCapture(e.pointerId);}}
        onPointerMove={e=>{if(drag.current)turn(drag.current.angle+(e.clientX-drag.current.x)*1.5);}}
        onPointerCancel={()=>{drag.current=null;}} onPointerUp={()=>{drag.current=null;}}>
        {frame ? <Image draggable={false} src={frame.url} alt={frame.alt} width={720} height={540}/> : <Pillar angle={angle}/>}
      </div><label>Rotate view <input type="range" min="0" max="359" value={angle} onChange={e=>turn(Number(e.target.value))}/></label></>}
    </dialog></>;
}
