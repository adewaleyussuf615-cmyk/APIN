'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { SocialLinks } from '@/components/SocialLinks';
import { nigeriaPath } from '@/lib/nigeria';

import routes from '@/content/routes.json';
import homeSnapshot from '@/content/home.json';
const link = (path: string) => /^(https:\/\/|mailto:|tel:|\/)/.test(path) ? path : (routes as Record<string, string>)[path] || '/' + path;




function Icon({ name = 'chevron', className = '' }: { name?: 'chevron' | 'search' | 'menu' | 'close' | 'play' | 'globe'; className?: string }) {
  const paths = { chevron: 'm9 5 7 7-7 7', search: 'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0', menu: 'M3 6h18M3 12h18M3 18h18', close: 'm5 5 14 14M19 5 5 19', play: 'm8 4 12 8-12 8Z', globe: 'M2 12h20M12 2a17 17 0 0 1 0 20 17 17 0 0 1 0-20M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0' };
  return <svg className={`icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
function CTA({ href, children, outline = false }: { href: string; children: React.ReactNode; outline?: boolean }) {
  return <a className={`pill ${outline ? 'outline' : ''}`} href={href}>{children}<Icon /></a>;
}
function Photo({ name, alt, hero = false, className = '' }: { name: string; alt: string; hero?: boolean; className?: string }) {
  return <Image className={className} src={name.startsWith('/') ? name : `/assets/official/${name}-${hero ? '1920' : '1280'}.webp`} unoptimized={name.startsWith('/cms-media/')} alt={alt} width={hero ? 1920 : 1280} height={hero ? 1280 : 854} sizes={hero ? '(max-width: 700px) 100vw, 94vw' : '(max-width: 700px) 85vw, 45vw'} priority={hero} />;
}
function Waves() {
  return <svg className="waves" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60Q300 0 700 100T1440 25V140H0Z" fill="#55beca" opacity=".08"/><path d="M0 105Q400 170 900 55T1440 80V140H0Z" fill="#a8d438" opacity=".09"/></svg>;
}

export function Homepage({ lite, children, content = homeSnapshot }: { lite: boolean; children?: React.ReactNode; content?: typeof homeSnapshot }) {
  const {navigation,features,news}=content;
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const [feature, setFeature] = useState(0);
  const [activePanel, setActivePanel] = useState<'team' | 'partner' | null>(null);
  const [preferences, setPreferences] = useState(false);
  const [newsPosition, setNewsPosition] = useState(0);
  const newsTrack = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  const menuButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const searchInput = useRef<HTMLInputElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const preferenceTrigger = useRef<HTMLElement | null>(null);
  const settingsButton = useRef<HTMLButtonElement>(null);
  const settingsDialog = useRef<HTMLDialogElement>(null);
  const current = features[feature % features.length];
  const pathname = usePathname();
  const activeGroups = ['/about','/what-we-do','/impact','/partner','/news','/stories','/resources'];
  const currentGroup = pathname.startsWith('/research') || pathname.startsWith('/newsletter') ? 6 : pathname.startsWith('/careers') || pathname==='/contact' ? 3 : pathname.startsWith('/events') ? 4 : activeGroups.findIndex(p => pathname.startsWith(p));

  useEffect(() => {
    function dismiss(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (search) searchButton.current?.focus();
        else if (mobile) mobileButton.current?.focus();
        else if (openMenu !== null) menuButtons.current[openMenu]?.focus();
        setOpenMenu(null); setMobile(false); setSearch(false);
      }
    }
    function outside(event: PointerEvent) {
      if (header.current && !header.current.contains(event.target as Node)) { setOpenMenu(null); setSearch(false); }
    }
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', outside);
    return () => { document.removeEventListener('keydown', dismiss); document.removeEventListener('pointerdown', outside); };
  }, [openMenu, search, mobile]);
  useEffect(() => { if (search) searchInput.current?.focus(); }, [search]);
  useEffect(() => {
    if (preferences) { preferenceTrigger.current = document.activeElement as HTMLElement; settingsDialog.current?.showModal(); }
    else settingsDialog.current?.close();
  }, [preferences]);

  function toggleLite() {
    document.cookie = `apin-lite=${lite ? '0' : '1'}; path=/; max-age=31536000; SameSite=Lax`;
    window.location.reload();
  }
  function advanceNews(direction: number) {
    const track = newsTrack.current;
    if (track) track.scrollBy({ left: direction * (track.querySelector('article')?.clientWidth || 400), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  return <div className={lite ? 'homepage lite' : 'homepage'}>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="header" ref={header}>
      <Link className="logo" href="/" aria-label="APIN Public Health Initiatives home"><Image src="/assets/official/logo.webp" width={116} height={116} alt="APIN Public Health Initiatives" priority /></Link>
      <div className="utilities"><span className="language"><Icon name="globe"/> English</span><button onClick={toggleLite} aria-pressed={lite}>Low bandwidth{lite ? ': on' : ''}</button><button ref={searchButton} aria-expanded={search} aria-controls="site-search" onClick={() => { setSearch(!search); setOpenMenu(null); }}>Search <Icon name="search"/></button></div>
      <button ref={mobileButton} className="mobile-toggle" aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} aria-controls="primary-navigation" onClick={() => {setMobile(!mobile);setOpenMenu(null);}}><Icon name={mobile ? 'close' : 'menu'}/></button>
      <nav id="primary-navigation" className={mobile ? 'navigation is-open' : 'navigation'} aria-label="Primary navigation">
        {navigation.map((item, i) => <div className="nav-item" key={item.name}>
          <button className={currentGroup === i ? 'is-current' : ''} ref={el => {menuButtons.current[i] = el;}} aria-expanded={openMenu === i} aria-controls={`mega-${i}`} onClick={() => {setOpenMenu(openMenu === i ? null : i);setSearch(false);}}>{item.name}<Icon className={openMenu === i ? 'rotate-up' : 'rotate-down'}/></button>
          <div id={`mega-${i}`} className="mega" hidden={openMenu !== i}>
            <div className="mega-links"><h2>{item.name}</h2>{item.links.map(({label, href}) => <a href={link(href)} key={href}>{label}</a>)}</div>
            {!lite && <a className="mega-feature" href={link(item.href)}><Photo name={item.image} alt={item.alt}/><span>{item.feature}<Icon/></span></a>}
          </div>
        </div>)}
      </nav>
      <form id="site-search" className="search-panel" hidden={!search} action="/search" method="get"><label htmlFor="query">Search APIN</label><div><input ref={searchInput} id="query" name="q" type="search" placeholder="Stories, research, opportunities…" required/><button className="pill" type="submit">Search<Icon name="search"/></button></div><small>Search our stories, expertise, people and publications.</small></form>
    </header>

    {children || <main id="main-content">
      <section className="hero arcs" aria-labelledby="hero-title"><div className="shell hero-copy"><h1 id="hero-title">{content.heroLineOne}<br/>{content.heroLineTwo}</h1><p>{content.heroIntro}</p><CTA href={link(content.heroActionHref)}>{content.heroActionLabel}</CTA></div></section>
      <section className="introduction" aria-labelledby="about-heading">
        <div className="shell">
          {!lite && <figure className="hero-photo"><Photo name={content.heroImage} hero alt={content.heroAlt}/><figcaption>{content.heroCaption}</figcaption></figure>}
          <div className="about-card"><h2 id="about-heading">{content.aboutHeading}</h2><p>{content.aboutIntro}</p><a className="text-link" href={link(content.aboutActionHref)}>{content.aboutActionLabel}<Icon/></a></div>
        </div>
      </section>

      <section className="feature-section" aria-label="Featured stories" aria-roledescription="carousel"><div className="shell feature-grid">
        <div className="feature-copy" aria-live="polite" aria-atomic="true"><p className="eyebrow">{current.label}</p><h2>{current.title}</h2><span className="accent-rule"/><p>{current.body}</p><a className="text-link" href={link(current.href)}>{content.featureActionLabel}<Icon/></a></div>
        {!lite && <div className="ring-photo"><Photo name={current.image} alt={current.alt}/></div>}
      </div><div className="shell carousel-bottom"><div className="arrow-controls"><button aria-label="Previous featured story" onClick={() => setFeature((feature + features.length - 1) % features.length)}><Icon className="back"/></button><button aria-label="Next featured story" onClick={() => setFeature((feature + 1) % features.length)}><Icon/></button><span className="slide-count">{feature + 1} / {features.length}</span></div><div className="progress-track" aria-hidden="true"><span style={{ width: `${100 / features.length}%`, transform: `translateX(${feature * 100}%)` }}/></div></div><Waves/></section>

      <section className="reach" aria-labelledby="reach-heading"><div className="shell reach-grid"><div className="reach-copy"><p className="eyebrow">{content.reachEyebrow}</p><h2 id="reach-heading">{content.reachLineOne}<br/>{content.reachLineTwo}</h2><p>{content.reachIntro}</p><CTA href={link(content.reachActionHref)} outline>{content.reachActionLabel}</CTA></div><div className="map-wrap"><svg className="nigeria-map" viewBox="0 0 790 650" role="img" aria-label="Outline of Nigeria with APIN headquarters in Abuja"><path d={nigeriaPath} className="country"/><circle cx="310" cy="309" r="22" className="map-halo"/><circle cx="310" cy="309" r="7" className="map-dot"/><text x="339" y="308">Abuja</text><text className="map-sub" x="339" y="331">APIN headquarters</text></svg><p className="map-caption">{content.mapCaption}</p></div></div></section>

      <section className="video-feature feature-section" aria-labelledby="video-heading"><div className="shell feature-grid reverse">
        {!lite && <a className="ring-photo film-photo" href={content.videoUrl} aria-label="Watch videos on APIN’s official YouTube channel"><Photo name={content.videoImage} alt={content.videoAlt}/><span className="play-button"><Icon name="play"/></span></a>}
        <div className="feature-copy"><p className="eyebrow">{content.videoEyebrow}</p><h2 id="video-heading">{content.videoLineOne}<br/>{content.videoLineTwo}</h2><span className="accent-rule"/><p>{content.videoIntro}</p><a className="text-link" href={content.videoUrl}>{content.videoActionLabel}<Icon/></a></div>
      </div><Waves/></section>

      <section className="news-section" aria-labelledby="news-heading"><div className="shell"><h2 id="news-heading">{content.newsHeading}</h2></div><div className="news-track" ref={newsTrack} onScroll={e => {const t=e.currentTarget;setNewsPosition(t.scrollLeft / Math.max(1,t.scrollWidth-t.clientWidth));}}>
        <div className="news-intro"><p>{content.newsIntro}</p><CTA href={link(content.newsActionHref)}>{content.newsActionLabel}</CTA></div>
        {news.map(item => <article className="news-card" key={item.title}><a href={link(item.href)}>{!lite && <Image src={item.image} unoptimized={item.image.startsWith('/cms-media/')} alt={item.alt} width={800} height={533} sizes="(max-width: 700px) 85vw, 30vw"/>}<div className="news-card-copy"><span>{item.category}</span><h3>{item.title}</h3><time dateTime={item.date}>{new Date(item.date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}</time></div></a></article>)}
      </div><div className="shell news-controls"><div className="arrow-controls"><button aria-label="Previous news items" disabled={newsPosition < .01} onClick={() => advanceNews(-1)}><Icon className="back"/></button><button aria-label="Next news items" disabled={newsPosition > .99} onClick={() => advanceNews(1)}><Icon/></button></div><div className="progress-track" aria-hidden="true"><span style={{width:`${20+newsPosition*80}%`}}/></div></div></section>

      <section className={`action-panels ${activePanel ? `active-${activePanel}` : ''}`} aria-label="Get involved" onMouseLeave={() => setActivePanel(null)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node | null))setActivePanel(null);}}>
        <article className="action-panel team arcs" onMouseEnter={()=>setActivePanel('team')} onFocus={()=>setActivePanel('team')}><div className="action-copy"><h2>{content.teamHeading}</h2><p>{content.teamIntro}</p><CTA href={link(content.teamActionHref)} outline>{content.teamActionLabel}</CTA></div>{!lite && <div className="arch-photo"><Photo name={content.teamImage} alt={content.teamAlt}/></div>}</article>
        <article className="action-panel partner arcs" onMouseEnter={()=>setActivePanel('partner')} onFocus={()=>setActivePanel('partner')}><div className="action-copy"><h2>{content.partnerHeading}</h2><p>{content.partnerIntro}</p><CTA href={link(content.partnerActionHref)} outline>{content.partnerActionLabel}</CTA></div>{!lite && <div className="arch-photo"><Photo name={content.partnerImage} alt={content.partnerAlt}/></div>}</article>
      </section>
    </main>}

    <footer className="footer"><div className="footer-grid"><div className="footer-about"><Link href="/" aria-label="APIN home"><Image src="/assets/official/logo.webp" width={110} height={110} alt="APIN Public Health Initiatives"/></Link><p>{content.footerIntro}</p></div>
      <div className="footer-links"><div>{content.footerPrimary.map(l=><a key={l.href} href={link(l.href)}>{l.label}</a>)}</div><div>{content.footerSecondary.map(l=><a key={l.href} href={link(l.href)}>{l.label}</a>)}</div><address><strong>{content.officeHeading}</strong><p style={{whiteSpace:'pre-line'}}>{content.officeAddress}</p><a href={link(content.officeActionHref)}>{content.officeActionLabel}</a></address></div>
      <div className="footer-connect"><h2>{content.connectHeading}</h2><p>{content.connectIntro}</p><CTA href={link(content.connectActionHref)}>{content.connectActionLabel}</CTA><SocialLinks urls={content}/></div>
    </div><div className="footer-bottom"><span>© {new Date().getFullYear()} APIN Public Health Initiatives</span><button onClick={()=>setPreferences(true)}>Privacy & preferences</button><span><Link href="/privacy">Privacy</Link> · <Link href="/cookies">Cookies</Link> · <Link href="/terms">Terms</Link></span></div></footer>
    <button ref={settingsButton} className="preferences-button" aria-label="Privacy and bandwidth preferences" onClick={()=>setPreferences(true)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6Z"/><path d="m8 12 3 3 5-6"/></svg></button>
    <dialog ref={settingsDialog} className="preferences-dialog" aria-labelledby="preferences-heading" onCancel={()=>setPreferences(false)} onClose={()=>{setPreferences(false);preferenceTrigger.current?.focus();}}><button className="dialog-close" onClick={()=>setPreferences(false)} aria-label="Close preferences"><Icon name="close"/></button><h2 id="preferences-heading">Your preferences</h2><p>This local preview does not load analytics or advertising cookies. It saves only your low-bandwidth preference when you change it.</p><p>Low-bandwidth mode omits editorial photographs from the page before it loads.</p><button className="pill" onClick={toggleLite}>{lite ? 'Show photographs' : 'Enable low bandwidth'}</button></dialog>
  </div>;
}


