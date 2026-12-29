'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import PortfolioSearch from './search';
import VelocityTilt from './velocity-tilt';
import { projects, github, base, type Project } from './data';
export function Icon({name,size=18}: {name:string;size?:number}) {
 const paths: Record<string,React.ReactNode> = {
 arrow:<><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
 external:<><path d="M7 17 17 7M7 7h10v10"/></>,
 menu:<><path d="M4 6h16M4 12h16M4 18h16"/></>,
 close:<><path d="m6 6 12 12M18 6 6 18"/></>,
 mail:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
 github:<><path d="M9 19c-4 1-4-2-6-2m12 5v-3a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6A4.6 4.6 0 0 0 18.4 7a4.2 4.2 0 0 0-.1-3.7S17.3 3 15 4.8a13 13 0 0 0-6 0C6.7 3 5.7 3.3 5.7 3.3A4.2 4.2 0 0 0 5.6 7a4.6 4.6 0 0 0-1.3 3.7c0 4.7 2.8 5.7 5.5 6A3 3 0 0 0 9 19v3"/></>,
 code:<><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16"/></>,
 download:<><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></>,
 };
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.arrow}</svg>;
}
export function Header() {
 const [open,setOpen]=useState(false);
 return <header className="header"><div className="wrap nav"><Link href="/" className="brand" aria-label="Mohammad Sami home" data-guide="Return to the portfolio homepage"><span className="brand-mark">MS<span>.</span></span><span>Mohammad Sami</span></Link><div className="nav-controls"><PortfolioSearch onNavigate={()=>setOpen(false)}/><button className="mobile-menu" data-guide={open?"Close the navigation menu":"Open the navigation menu"} type="button" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="navlinks" onClick={()=>setOpen(!open)}><Icon name={open?'close':'menu'}/></button></div><nav id="navlinks" className={open?'navlinks open':'navlinks'} aria-label="Main navigation">{[['Work','/#projects','Explore six featured projects'],['Experience','/#experience','See current and previous employment'],['Skills','/#skills','Browse my engineering toolkit'],['Notes','/#notes','Read my technical articles'],['Contact','/#contact','Find ways to contact me']].map(([name,url,guide])=><Link key={name} href={url} data-guide={guide} onClick={()=>setOpen(false)}>{name}</Link>)}<Link className="nav-resume" href="/resume/" data-guide="View my print-ready Resume" onClick={()=>setOpen(false)}>Resume <Icon name="external" size={15}/></Link></nav></div></header>;
}
export function Footer(){return <footer className="footer"><div className="wrap footer-inner"><Link href="/" className="brand" data-guide="Return to the homepage"><span className="brand-mark">MS<span>.</span></span> Mohammad Sami</Link><span>Built with Next.js & TypeScript.</span><div><a href={github} data-guide="Explore my GitHub profile">GitHub</a><a href="https://www.linkedin.com/in/mohammadsami9/" data-guide="Connect with me on LinkedIn">LinkedIn</a><a href="mailto:mohammadsami992004@gmail.com" data-guide="Compose an email in your mail app">Email</a></div></div></footer>}
export function ProjectVisual({project:p}:{project:Project}) {
 if(p.image) return <div className="project-visual screenshot"><img src={base+p.image} alt={p.imageAlt}/><span>Actual local demo</span></div>;
 return <div className={'project-visual '+p.visual} aria-hidden="true"><div className="diagram-window"><div className="diagram-bar"><i/><i/><i/><span>{p.category.toUpperCase()}</span></div><div className="diagram-content">{p.architecture.slice(0,3).map((item,i)=><div className="diagram-node" key={item}><span>{String(i+1).padStart(2,'0')}</span>{item}</div>)}</div><div className="diagram-label">Architecture</div></div></div>;
}
export function ProjectGrid(){
 const [filter,setFilter]=useState('All');
 return <><div className="filter" aria-label="Filter projects">{['All','Full-stack','Data','Desktop','Web'].map(f=><button type="button" key={f} aria-pressed={filter===f} data-guide={f==='All'?'Show all six projects':'Show only '+f.toLowerCase()+' projects'} onClick={()=>setFilter(f)}>{f}{f==='All'?' projects':''}</button>)}</div><div className="project-grid">{projects.filter(p=>filter==='All'||p.category===filter).map(p=><VelocityTilt key={p.slug}><Link className="visual-link" href={'/projects/'+p.slug+'/'} aria-label={'Case study: '+p.title} data-guide="Explore the project architecture and implementation"><ProjectVisual project={p}/></Link><div className="project-body"><div className="project-meta"><span>{p.category}</span><span className="tested">{p.status}</span></div><h3><Link href={'/projects/'+p.slug+'/'} data-guide="Open this project case study">{p.title}</Link></h3><p>{p.description}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="card-links"><Link href={'/projects/'+p.slug+'/'} data-guide="Read about the problem, design and testing">Case study <Icon name="arrow" size={16}/></Link><a href={github+'/'+p.repo} target="_blank" rel="noreferrer" data-guide="Explore the source code on GitHub">GitHub <Icon name="external" size={16}/></a></div></div></VelocityTilt>)}</div><p className="fine-print">Status labels describe local verification, not production deployment. Projects without a captured demo use an architecture diagram.</p></>;
}
type Repo = {name:string; html_url:string; pushed_at:string};
export function GithubActivity(){
 const [repos,setRepos]=useState<Repo[]|null>(null);
 const [failed,setFailed]=useState(false);
 useEffect(()=>{const controller=new AbortController(); const timeout=setTimeout(()=>controller.abort(),6000);
 fetch('https://api.github.com/users/MastiNai/repos?sort=pushed&per_page=5',{signal:controller.signal}).then(r=>{if(!r.ok)throw Error('GitHub unavailable');return r.json()}).then((data:Repo[])=>{if(!Array.isArray(data))throw Error('Invalid response');setRepos(data)}).catch(()=>setFailed(true)).finally(()=>clearTimeout(timeout));
 return()=>{clearTimeout(timeout);controller.abort()};},[]);
 return <div className="github-box"><div><Icon name="github" size={24}/><h3>GitHub activity</h3><p>{repos?'Latest public repositories by push date.':failed?'Live activity unavailable. Browse my public repositories directly.':'Loading public repository activity…'}</p></div>{repos&&repos.length>0?<ul className="activity-list">{repos.map(r=><li key={r.name}><a href={r.html_url} target="_blank" rel="noreferrer" data-guide="Open this public repository">{r.name}<Icon name="external" size={15}/></a><time dateTime={r.pushed_at}>{new Date(r.pushed_at).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}</time></li>)}</ul>:<div className="fallback-repos">{projects.slice(0,3).map(p=><a key={p.slug} href={github+'/'+p.repo} data-guide="Open the project repository">{p.title} <Icon name="external" size={15}/></a>)}</div>}<a className="text-link" href={github+'?tab=repositories'} data-guide="Browse all of my public repositories">View all repositories <Icon name="arrow" size={16}/></a></div>;
}
export function PrintButton(){return <button type="button" className="button primary" data-guide="Open your browser print dialog to save a PDF" onClick={()=>window.print()}><Icon name="download"/> Print / save as PDF</button>}
export function PortfolioTerminal(){
 const [command,setCommand]=useState('');
 const [lines,setLines]=useState<string[]>(['Type help to explore the portfolio.']);
 function run(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const c=command.trim().toLowerCase();if(!c)return;setCommand('');if(c==='clear'){setLines([]);return}const responses:Record<string,string>={help:'Commands: help, whoami, projects, skills, experience, education, contact, clear',whoami:'Mohammad Sami — Computer Science undergraduate and full-stack developer.',projects:projects.map(p=>p.title).join(' · '),skills:'Java, Python, JavaScript, TypeScript, React, Spring Boot, MySQL, C#',experience:'Founding Team Tech Intern at Lowkey Marketing (Dec 2026–Present); Frontend Developer Intern at Expertia AI (May–July 2025)',education:'B.E. Computer Science, Chandigarh University (2023–2027 expected)',contact:'Email: mohammadsami992004@gmail.com'};setLines(old=>[...old.slice(-18),'$ '+command, responses[c]||'Unknown command. Type help.'])}
 return <details className="terminal"><summary data-guide="Expand the terminal and type commands to explore">Interactive portfolio terminal</summary><div className="terminal-output" role="log" aria-live="polite">{lines.map((line,i)=><div key={i}>{line}</div>)}</div><form onSubmit={run}><label htmlFor="terminal-command">$</label><input id="terminal-command" value={command} onChange={e=>setCommand(e.target.value)} placeholder="Enter a command" autoComplete="off"/><button type="submit" data-guide="Run the command entered in the terminal">Run</button></form></details>
}
