import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { notFound, permanentRedirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Homepage } from '@/components/homepage/Homepage';
import { EnquiryForm } from '@/components/EnquiryForm';
import { ContentBlocks } from '@/components/ContentBlocks';
import { ContentListing } from '@/components/ContentListing';
import { ShareTools } from '@/components/ShareTools';
import { sectionName, excerpt, ContentPage } from '@/lib/content';
import { getSiteContent } from '@/lib/cms';
import routes from '@/content/routes.json';

type Props = {params:Promise<{slug:string[]}>;searchParams:Promise<{q?:string;page?:string;section?:string;sort?:string}>};
const makeHubs = (pages:ContentPage[]):Record<string,string[]> => ({
 '/research/publications':pages.filter(p=>p.route.startsWith('/research/publications/')).map(p=>p.route),
 '/about':['/about/our-story','/about/mission','/about/leadership','/about/board','/about/management','/about/trustees','/about/history'],
 '/what-we-do':pages.filter(p=>p.route.startsWith('/what-we-do/')).map(p=>p.route),
 '/stories':pages.filter(p=>p.route.startsWith('/stories/')).map(p=>p.route),
 '/news':pages.filter(p=>p.route.startsWith('/news/')).map(p=>p.route),
 '/research':['/research/publications','/research/ethics','/what-we-do/research-implementation-science'],
 '/impact':['/impact/gallery','/impact/where-we-work','/stories'],
 '/impact/gallery':pages.filter(p=>/^\/impact\/gallery\/(2023|2024|2025)$/.test(p.route)).map(p=>p.route),
 '/partner':['/partner/funders','/partner/governments','/partner/researchers','/partner/industry','/partner/technology'],
 '/resources':['/research/publications','/newsletter','/research/ethics'],
 '/events':pages.filter(p=>/conference|symposium|training|meeting/.test(p.route)&&p.route.startsWith('/impact/gallery/')).map(p=>p.route)
});
const banners:Record<string,{name:string;alt:string}>={
 '/about':{name:'community',alt:'APIN community health engagement.'},
 '/what-we-do':{name:'maternal',alt:'A healthcare worker consulting with a mother and baby.'},
 '/research':{name:'research',alt:'Participants discussing research at an APIN event.'},
 '/resources':{name:'research',alt:'Research posters and discussions at an APIN event.'},
 '/impact':{name:'outreach',alt:'APIN health outreach in a rural community.'},
 '/partner':{name:'partner',alt:'APIN leaders meeting public health partners.'},
 '/careers':{name:'symposium',alt:'Public health professionals at an APIN symposium.'}
};
function Breadcrumbs({title,parent}:{title:string;parent?:{name:string;href:string}}){return <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">|</span>{parent&&<><Link href={parent.href}>{parent.name}</Link><span aria-hidden="true">|</span></>}<span aria-current="page">{title}</span></nav>;}
function PageNav({links,label='On this page'}:{links:{name:string;href:string}[];label?:string}){return <aside className="page-rail"><details open><summary>{label}</summary><nav aria-label={label}>{links.map((l,i)=><Link key={l.href+i} href={l.href}>{l.name}</Link>)}</nav></details></aside>;}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {pages}=await getSiteContent();const {slug}=await params;const p=pages.find(p=>p.route==='/'+slug.join('/'));return {title:(p?.title||'Search')+' | APIN Public Health Initiatives'};}
export default async function ContentRoute({params,searchParams}:Props){
 const {pages,home}=await getSiteContent();if(!home)throw new Error('Publish the site homepage before enabling CMS mode.');const findPage=(route:string)=>pages.find(p=>p.route===route);const hubs=makeHubs(pages);
 const {slug}=await params;const route='/'+slug.join('/');const query=await searchParams;const lite=(await cookies()).get('apin-lite')?.value==='1';
 const alias=(routes as Record<string,string>)[slug.join('/')];if(alias&&alias!==route)permanentRedirect(alias);
 const page=findPage(route);if(!page&&route!='/search')notFound();
 const isSearch=route==='/search', catalog=isSearch||route==='/research/publications'||route==='/events';
 const storytelling=['/stories','/news','/impact/gallery'].includes(route);
 const q=(query.q||'').trim().slice(0,200),sort=query.sort==='title'?'title':'recent';
 const filters=['about','what-we-do','research','stories','news','impact'];const section=filters.includes(query.section||'')?query.section:'';
 let items:ContentPage[]=isSearch?(q?pages.filter(p=>(p.title+' '+p.blocks.map(b=>b.text||'').join(' ')).toLowerCase().includes(q.toLowerCase())):[]):(hubs[route]||[]).map(r=>findPage(r)).filter((p):p is ContentPage=>Boolean(p));
 if(!isSearch&&q)items=items.filter(p=>(p.title+' '+p.blocks.map(b=>b.text||'').join(' ')).toLowerCase().includes(q.toLowerCase()));
 if(isSearch&&section)items=items.filter(p=>p.route.split('/')[1]===section);
 if(catalog)items=[...items].sort((a,b)=>sort==='title'?a.title.localeCompare(b.title):b.date.localeCompare(a.date));
 const count=items.length,total=Math.max(1,Math.ceil(count/12)),current=Math.min(total,Math.max(1,Number.parseInt(query.page||'1')||1)),visible=items.slice((current-1)*12,current*12);
 const pager=(n:number)=>route+'?'+new URLSearchParams({...(q?{q}:{}),...(section?{section}:{}),sort,page:String(n)}).toString();
 const pagination=total>1?<nav className="pagination" aria-label="Results pages">{current>1&&<Link href={pager(current-1)}>Previous</Link>}<span>Page {current} of {total}</span>{current<total&&<Link href={pager(current+1)}>Next</Link>}</nav>:null;
 const title=isSearch?'Search':page!.title;
 if(catalog)return <Homepage lite={lite} content={home}><main id="main-content" className="reference-page catalog-page"><header className="catalog-heading arcs"><h1>{title}</h1></header><div className="catalog-surface"><div className="catalog-layout"><aside className="catalog-filters"><form action={route}><label htmlFor="catalog-query">Search</label><div className="keyword-field"><input id="catalog-query" type="search" name="q" defaultValue={q} placeholder="Search keyword" maxLength={200}/><button type="submit" aria-label="Search results"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg></button></div><Link className="clear-filters" href={route}>Clear all</Link><details className="filter-options" open><summary>Filters</summary>{isSearch&&<label>Content section<select name="section" defaultValue={section}><option value="">All sections</option>{filters.map(s=><option key={s} value={s}>{sectionName('/'+s)}</option>)}</select></label>}<label>Sort by<select name="sort" defaultValue={sort}><option value="recent">Most recent</option><option value="title">Title A–Z</option></select></label><button className="pill" type="submit">Apply filters</button></details></form></aside><div className="catalog-results"><p className="result-count" role="status">{count?`${(current-1)*12+1} – ${Math.min(current*12,count)} of ${count} results`:q?'No results found. Try a broader topic.':isSearch?'Enter a keyword to search APIN’s work.':'No results found.'}</p><ContentListing items={visible} lite={lite} variant="rows"/>{pagination}</div></div></div></main></Homepage>;
 if(storytelling)return <Homepage lite={lite} content={home}><main id="main-content" className="reference-page storytelling"><div className="story-hub-heading"><PageNav label="Explore" links={[{name:'Stories',href:'/stories'},{name:'News',href:'/news'},{name:'Our work in pictures',href:'/impact/gallery'}]}/><header><h1>{title}</h1><p>{excerpt(page!)}</p></header></div><ContentListing items={visible} lite={lite} variant="tiles"/>{pagination}</main></Homepage>;
 const banner=banners[route];const article=/^\/(news|stories)\//.test(route);const lead=article?page!.blocks.find(b=>b.type==='image'):undefined;
 const blocks=lead?page!.blocks.filter(b=>b!==lead):page!.blocks;
 const headings=blocks.map((b,i)=>({b,i})).filter(({b})=>b.type==='heading'&&(b.text?.length||0)<110).slice(0,12);
 const railLinks=headings.length?headings.map(({b,i})=>({name:b.text!,href:'#section-'+i})):items.length?items.map(p=>({name:p.title,href:p.route})):[{name:sectionName(route),href:findPage('/'+slug[0])?'/'+slug[0]:'/about'},{name:'Contact APIN',href:'/contact'}];
 const parent=slug.length>1?{name:sectionName(route),href:findPage('/'+slug[0])?'/'+slug[0]:'/about'}:undefined;
 return <Homepage lite={lite} content={home}><main id="main-content" className={`reference-page editorial-page ${article?'article-page':''} ${banner?'overview-page':''}`}>
 {banner&&!lite?<><div className="overview-banner"><Image src={'/assets/official/'+banner.name+'-1920.webp'} alt={banner.alt} width={1920} height={1280} sizes="100vw" priority/><Breadcrumbs title={title}/></div><p className="banner-caption">{banner.alt} Photograph: APIN Public Health Initiatives.</p></>:<Breadcrumbs title={title} parent={parent}/>}
 <div className="editorial-layout"><PageNav links={railLinks}/><article className="reading-column">{lead?.src&&!lite&&<figure className="article-lead"><Image src={lead.src} unoptimized={lead.src.startsWith('/cms-media/')} alt={lead.alt||page!.title} width={1200} height={800} sizes="(max-width: 850px) 100vw, 760px" priority/>{lead.alt&&<figcaption>{lead.alt}</figcaption>}</figure>}
 {article&&page!.date&&<time className="date-label" dateTime={page!.date}>{new Date(page!.date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}</time>}
 <h1>{title}</h1><ContentBlocks blocks={blocks} lite={lite} title={title}/>
 {['/contact','/partner/enquire'].includes(route)&&<EnquiryForm/>}
 {route==='/resources'&&<form className="resource-hub-search" action="/research/publications"><label htmlFor="resource-query">Search publications</label><div className="keyword-field"><input id="resource-query" name="q" type="search" placeholder="Search keyword"/><button type="submit" aria-label="Search publications">→</button></div></form>}
 {items.length>0&&<section className="related-paths"><h2>{route==='/what-we-do'?'Explore our expertise':'Explore more'}</h2>{items.map(p=><Link key={p.route} href={p.route}><span>{p.title}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></Link>)}</section>}
 <div className="article-end"><ShareTools title={title}/><Link href="#main-content">Back to top ↑</Link></div></article><div className="share-rail"><ShareTools title={title} compact/></div></div>
 </main></Homepage>;
}
