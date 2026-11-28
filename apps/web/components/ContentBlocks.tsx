import Image from 'next/image';
import Link from 'next/link';
import { Block } from '@/lib/content';
export function ContentBlocks({ blocks, lite, title }: { blocks: Block[]; lite: boolean; title: string }) {
  return <div className="article-body">{blocks.map((b,i)=>{
    if(b.type==='heading') return <h2 id={`section-${i}`} key={i}>{b.text}</h2>;
    if(b.type==='paragraph') return <p key={i}>{b.text}</p>;
    if(b.type==='quote') return <blockquote key={i}>{b.text}</blockquote>;
    if(b.type==='image' && b.src && !lite) return <figure key={i}><Image src={b.src} unoptimized={b.src.startsWith('/cms-media/')} alt={b.alt || title} width={1200} height={800} sizes="(max-width: 800px) 90vw, 800px"/>{b.alt && <figcaption>{b.alt}</figcaption>}</figure>;
    if(b.type==='link' && b.href) return <p className="article-link" key={i}><Link href={b.href}>{b.text} <span aria-hidden="true">↗</span></Link></p>;
    return null;
  })}</div>;
}
