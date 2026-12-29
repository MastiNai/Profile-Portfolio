import { notes } from '../../data';
import {Header,Footer} from '../../components';
import Link from 'next/link';
import {notFound} from 'next/navigation';
export function generateStaticParams(){return notes.map(n=>({slug:n.slug}))}
export async function generateMetadata({params}: {params:Promise<{slug:string}>}){const {slug}=await params;const note=notes.find(n=>n.slug===slug);return {title:note?.title||'Engineering note',description:note?.intro}}
export default async function Page({params}: {params:Promise<{slug:string}>}){const {slug}=await params;const n=notes.find(x=>x.slug===slug);if(!n)notFound();return <><Header/><main id="main" className="wrap detail note-detail"><Link className="back" href="/#notes" data-guide="Return to the engineering notes list">← All engineering notes</Link><p className="eyebrow">{n.tag}</p><h1>{n.title}</h1><p className="lead">{n.intro}</p><article className="prose">{n.sections.map(([heading,body])=><section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}</article><p className="fine-print">Draft engineering note based on the project implementation, pending portfolio owner review.</p></main><Footer/></>}
