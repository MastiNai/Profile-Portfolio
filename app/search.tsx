'use client';

import {useEffect, useMemo, useRef, useState} from 'react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {projects, notes, skills} from './data';

type Result = {title:string; category:string; detail:string; href:string; keywords?:string};
const sections: Result[] = [
  {title:'All projects',category:'Section',detail:'Explore six project case studies',href:'/#projects',keywords:'work portfolio repository github'},
  {title:'Lowkey Marketing',category:'Experience',detail:'Founding Team Tech Intern · Dec 2026 – Present',href:'/#experience',keywords:'current employment internship job'},
  {title:'Expertia AI',category:'Experience',detail:'Frontend Developer Intern · May – Jul 2025',href:'/#experience',keywords:'internship job experience frontend'},
  {title:'Chandigarh University',category:'Education',detail:'B.E. Computer Science · 2023–2027 (expected)',href:'/#experience',keywords:'degree college graduation education'},
  {title:'Resume',category:'Page',detail:'View and print the Resume',href:'/resume/',keywords:'cv download pdf career'},
  {title:'Contact',category:'Section',detail:'Email, LinkedIn and professional profiles',href:'/#contact',keywords:'email mohammadsami992004@gmail.com linkedin message'},
  {title:'Engineering notes',category:'Section',detail:'Technical articles and lessons',href:'/#notes',keywords:'blog learning'},
  {title:'Technical skills',category:'Section',detail:'Languages, frameworks and tools',href:'/#skills',keywords:'tech stack technologies'}
];
const results: Result[] = [
  ...sections,
  ...projects.map(p=>({title:p.title,category:'Project',detail:p.description,href:'/projects/'+p.slug+'/',keywords:[...p.stack,...p.features,p.repo,p.category].join(' ')})),
  ...notes.map(n=>({title:n.title,category:'Note',detail:n.intro,href:'/notes/'+n.slug+'/',keywords:n.tag+' '+n.sections.map(s=>s.join(' ')).join(' ')})),
  ...skills.flatMap(([category,...items])=>items.map(title=>({title,category:'Skill',detail:category,href:'/#skills',keywords:'technology expertise '+category})))
];
function normalize(value:string){return value.toLowerCase().normalize('NFKD').replace(/\p{Diacritic}/gu,'').trim()}

export default function PortfolioSearch({onNavigate}: {onNavigate?:()=>void}) {
  const [open,setOpen]=useState(false);
  const [query,setQuery]=useState('');
  const input=useRef<HTMLInputElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const wrapper=useRef<HTMLDivElement>(null);
  const list=useRef<HTMLUListElement>(null);
  const router=useRouter();
  const found=useMemo(()=>{
    const q=normalize(query);
    if(!q)return sections.slice(0,6);
    const tokens=q.split(/\s+/);
    return results.map((hit,i)=>{
      const title=normalize(hit.title);
      const combined=normalize([hit.title,hit.category,hit.detail,hit.keywords||''].join(' '));
      const score=title===q?100:title.startsWith(q)?75:title.includes(q)?50:tokens.every(t=>title.includes(t))?30:10;
      return {hit,i,score,matches:tokens.every(t=>combined.includes(t))};
    }).filter(r=>r.matches).sort((a,b)=>b.score-a.score||a.i-b.i).map(r=>r.hit);
  },[query]);

  function close(restore=false){setOpen(false);setQuery('');if(restore)requestAnimationFrame(()=>trigger.current?.focus())}
  function choose(href:string){close();onNavigate?.();router.push(href);}
  useEffect(()=>{
    function shortcut(e:KeyboardEvent){
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
        e.preventDefault();if(open)close(true);else setOpen(true);
      }else if(e.key==='Escape'&&open){e.preventDefault();close(true)}
    }
    function outside(e:PointerEvent){if(open&&e.target instanceof Node&&!wrapper.current?.contains(e.target))close()}
    document.addEventListener('keydown',shortcut);
    document.addEventListener('pointerdown',outside);
    return()=>{document.removeEventListener('keydown',shortcut);document.removeEventListener('pointerdown',outside)};
  },[open]);
  useEffect(()=>{if(open){const frame=requestAnimationFrame(()=>input.current?.focus());return()=>cancelAnimationFrame(frame)}},[open]);
  function handleKeys(e:React.KeyboardEvent<HTMLDivElement>){
    if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
    const links=Array.from(list.current?.querySelectorAll<HTMLAnchorElement>('a')||[]);
    if(!links.length)return;
    e.preventDefault();
    const index=links.indexOf(document.activeElement as HTMLAnchorElement);
    if(index===-1){links[e.key==='ArrowDown'?0:links.length-1].focus();return}
    const next=index+(e.key==='ArrowDown'?1:-1);
    if(next<0||next>=links.length)input.current?.focus();else links[next].focus();
  }

  return <div className="portfolio-search" ref={wrapper} onKeyDown={handleKeys}>
    <button ref={trigger} type="button" className={'search-trigger'+(open?' expanded':'')} aria-label={open?'Close portfolio search':'Search portfolio'} aria-expanded={open} aria-controls="portfolio-search-panel" data-guide="Search projects, skills, experience and articles" onClick={()=>open?close(true):setOpen(true)}>
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg><span className="search-trigger-text">Search</span><kbd className="search-shortcut">Ctrl K</kbd>
    </button>
    {open&&<div id="portfolio-search-panel" className="search-panel" role="search" aria-label="Search portfolio content">
      <form className="search-input-row" onSubmit={e=>{e.preventDefault();if(found.length)choose(found[0].href)}}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>
        <input ref={input} type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search projects, skills, notes…" aria-label="Search query" autoComplete="off" />
        <button type="button" className="search-close" aria-label="Close search" onClick={()=>close(true)}><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
      </form>
      <div className="search-result-heading" aria-live="polite">{query.trim()?found.length+' result'+(found.length===1?'':'s'):'Quick links'}</div>
      {found.length?<ul className="search-results" ref={list}>{found.map((hit,i)=><li key={hit.category+'-'+hit.title+'-'+i}><Link href={hit.href} onClick={()=>{close();onNavigate?.()}}><div><strong>{hit.title}</strong><span>{hit.detail}</span></div><span className="search-type">{hit.category}</span></Link></li>)}</ul>:<div className="search-empty"><strong>No matches found.</strong><p>Try a project name, skill or company.</p></div>}
      <div className="search-footer"><span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span><span><kbd>Enter</kbd> Open</span><span><kbd>Esc</kbd> Close</span></div>
    </div>}
  </div>
}
