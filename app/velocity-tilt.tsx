'use client';

import {useEffect,useRef} from 'react';

const clamp=(v:number,limit:number)=>Math.max(-limit,Math.min(limit,v));
export default function VelocityTilt({children}:{children:React.ReactNode}){
  const card=useRef<HTMLElement>(null);
  const frame=useRef<number>(0);
  const previous=useRef<{x:number;y:number;t:number}|null>(null);
  const state=useRef({baseX:0,baseY:0,velX:0,velY:0,x:0,y:0});
  function draw(){
    const s=state.current;
    if(!card.current||window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      card.current?.style.removeProperty('--tilt-x');card.current?.style.removeProperty('--tilt-y');frame.current=0;return;
    }
    s.velX*=.79;s.velY*=.79;
    const targetX=clamp(s.baseX+s.velX,4.5),targetY=clamp(s.baseY+s.velY,4.5);
    s.x+=(targetX-s.x)*.20;s.y+=(targetY-s.y)*.20;
    card.current.style.setProperty('--tilt-x',s.x.toFixed(3)+'deg');
    card.current.style.setProperty('--tilt-y',s.y.toFixed(3)+'deg');
    if(Math.abs(targetX-s.x)+Math.abs(targetY-s.y)+Math.abs(s.velX)+Math.abs(s.velY)>.035)frame.current=requestAnimationFrame(draw);
    else frame.current=0;
  }
  function schedule(){if(!frame.current)frame.current=requestAnimationFrame(draw)}
  function move(e:React.PointerEvent<HTMLElement>){
    if(e.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('tap-guide-active'))return;
    const r=e.currentTarget.getBoundingClientRect();
    const p=previous.current,t=performance.now(),dt=p?Math.max(t-p.t,8):16;
    const s=state.current;
    const vx=p?clamp((e.clientX-p.x)/dt*1.6,2.3):0;
    const vy=p?clamp((e.clientY-p.y)/dt*1.6,2.3):0;
    s.baseX=clamp(-(e.clientY-(r.top+r.height/2))/Math.max(1,r.height/2)*2.6,2.6);
    s.baseY=clamp((e.clientX-(r.left+r.width/2))/Math.max(1,r.width/2)*2.6,2.6);
    s.velX=-vy;s.velY=vx;
    previous.current={x:e.clientX,y:e.clientY,t};
    schedule();
  }
  function reset(){
    previous.current=null;
    const s=state.current;s.baseX=0;s.baseY=0;s.velX=0;s.velY=0;
    schedule();
  }
  useEffect(()=>()=>{if(frame.current)cancelAnimationFrame(frame.current)},[]);
  return <article ref={card} className="project-card velocity-tilt" onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset} onBlur={reset}>{children}</article>
}
