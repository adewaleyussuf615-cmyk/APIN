'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { SocialLinks } from '@/components/SocialLinks';
import { nigeriaPath } from '@/lib/nigeria';

import routes from '@/content/routes.json';
const youtube = 'https://www.youtube.com/channel/UCuZz59pjNHNsU2nJ0SNQ_sg';
const link = (path: string) => (routes as Record<string, string>)[path] || '/' + path;
const navigation = [
  { name: 'Who we are', links: [['About APIN', 'about'], ['Our story', 'our-story-2'], ['Vision, mission & values', 'vision-mission-values-3'], ['Executive leadership', 'executives'], ['Board of directors', 'board_of_directors']], image: 'partner', feature: 'A shared commitment to better health', href: 'our-story-2' },
  { name: 'What we do', links: [['Our expertise', 'our-expertise-2'], ['Research hub', 'research'], ['Research & ethics', 'apin-institutional-review-board'], ['Public health articles', 'apin-articles']], image: 'maternal', feature: 'Quality care, closer to communities', href: 'our-expertise-2' },
  { name: 'Our impact', links: [['Our impact', 'impact'], ['Success stories', 'success-stories'], ['Our activities in photos', 'our-activities-in-photos']], image: 'outreach', feature: 'People at the heart of public health', href: 'success-stories' },
  { name: 'Work with us', links: [['Careers', 'apin-careers'], ['Partner with APIN', 'partner']], image: 'research', feature: 'Bring your expertise. Make a difference.', href: 'apin-careers' },
  { name: 'News & events', links: [['Latest news', 'apin-news'], ['Events', 'events']], image: 'symposium', feature: 'Ideas and conversations that move health forward', href: 'apin-news' },
  { name: 'Stories & insights', links: [['Success stories', 'success-stories'], ['Articles', 'apin-articles']], image: 'community', feature: 'From our communities, in their voices', href: 'success-stories' },
  { name: 'Resources', links: [['Resource library', 'resources'], ['Newsletters', 'apin-newsletter'], ['Research articles', 'apin-articles'], ['Frequently asked questions', 'faq']], image: 'research', feature: 'Knowledge that strengthens practice', href: 'apin-articles' },
];
const features = [
  { title: 'Bringing quality care closer to communities.', body: 'APIN strengthens healthcare delivery and expands access to quality care in underserved communities across Nigeria.', image: 'maternal', alt: 'A healthcare worker consulting with a mother and baby at an APIN-supported health facility.', href: 'our-expertise-2', label: 'Community health' },
  { title: 'Evidence that moves public health forward.', body: 'Scientific research, clinical trials and bioethical oversight help translate knowledge into better public health practice.', image: 'research', alt: 'Researchers and stakeholders discussing a scientific poster at an APIN event.', href: 'apin-institutional-review-board', label: 'Research in action' },
  { title: 'Listening, learning and working together.', body: 'Strong relationships with communities are central to making quality healthcare more accessible.', image: 'community', alt: 'A health educator speaking with community members gathered beneath a tree.', href: 'success-stories', label: 'Community voices' },
];
const news = [
  {
    "title": "APIN appoints Dr. Jay Osi Samuels as Chief Executive Officer",
    "category": "News",
    "image": "/assets/migrated/d59c47ca69f810.webp",
    "href": "news/apin-public-health-initiatives-announces-executive-leadership-transition-appoints-dr-jay-osi-samuels-as-new-ceo",
    "alt": "Dr. Jay Osi Samuels - CEO-APIN",
    "date": "2026-10-06"
  },
  {
    "title": "APIN Commemorates World Tuberculosis Day In Abuja and Benue States!",
    "category": "News",
    "image": "/assets/migrated/2255a982cc6dd9.webp",
    "href": "news/apin-commemorates",
    "alt": "APIN Commemorates World Tuberculosis Day In Abuja and Benue States!",
    "date": "2025-03-25"
  },
  {
    "title": "Cervical Cancer Awareness: APIN Visits Apo Fish Market In Abuja",
    "category": "News",
    "image": "/assets/migrated/abd023e4525bec.webp",
    "href": "news/new-mission",
    "alt": "Cervical Cancer Awareness: APIN Visits Apo Fish Market In Abuja",
    "date": "2025-01-22"
  },
  {
    "title": "APIN Welcomes New Board Chairman!",
    "category": "News",
    "image": "/assets/migrated/f8db14be105bfc.webp",
    "href": "news/help-the-comunity",
    "alt": "APIN Welcomes New Board Chairman!",
    "date": "2025-01-05"
  }
];

function Icon({ name = 'chevron', className = '' }: { name?: 'chevron' | 'search' | 'menu' | 'close' | 'play' | 'globe'; className?: string }) {
  const paths = { chevron: 'm9 5 7 7-7 7', search: 'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0', menu: 'M3 6h18M3 12h18M3 18h18', close: 'm5 5 14 14M19 5 5 19', play: 'm8 4 12 8-12 8Z', globe: 'M2 12h20M12 2a17 17 0 0 1 0 20 17 17 0 0 1 0-20M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0' };
  return <svg className={`icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
function CTA({ href, children, outline = false }: { href: string; children: React.ReactNode; outline?: boolean }) {
  return <a className={`pill ${outline ? 'outline' : ''}`} href={href}>{children}<Icon /></a>;
}
function Photo({ name, alt, hero = false, className = '' }: { name: string; alt: string; hero?: boolean; className?: string }) {
  return <Image className={className} src={`/assets/official/${name}-${hero ? '1920' : '1280'}.webp`} alt={alt} width={hero ? 1920 : 1280} height={hero ? 1280 : 854} sizes={hero ? '(max-width: 700px) 100vw, 94vw' : '(max-width: 700px) 85vw, 45vw'} priority={hero} />;
}
function Waves() {
  return <svg className="waves" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60Q300 0 700 100T1440 25V140H0Z" fill="#55beca" opacity=".08"/><path d="M0 105Q400 170 900 55T1440 80V140H0Z" fill="#a8d438" opacity=".09"/></svg>;
}

export function Homepage({ lite, children }: { lite: boolean; children?: React.ReactNode }) {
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
  const settingsButton = useRef<HTMLButtonElement>(null);
  const settingsDialog = useRef<HTMLDialogElement>(null);
  const current = features[feature];
  const pathname = usePathname();
  const activeGroups = ['/about','/what-we-do','/impact','/partner','/news','/stories','/resources'];
  const currentGroup = pathname.startsWith('/research') || pathname.startsWith('/newsletter') ? 6 : pathname.startsWith('/careers') || pathname==='/contact' ? 3 : pathname.startsWith('/events') ? 4 : activeGroups.findIndex(p => pathname.startsWith(p));

  useEffect(() => {
    function dismiss(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (openMenu !== null) menuButtons.current[openMenu]?.focus();
        setOpenMenu(null); setMobile(false); setSearch(false);
      }
    }
    function outside(event: PointerEvent) {
      if (header.current && !header.current.contains(event.target as Node)) { setOpenMenu(null); setSearch(false); }
    }
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', outside);
    return () => { document.removeEventListener('keydown', dismiss); document.removeEventListener('pointerdown', outside); };
  }, [openMenu]);
  useEffect(() => { if (search) searchInput.current?.focus(); }, [search]);
  useEffect(() => {
    if (preferences) settingsDialog.current?.showModal();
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
      <div className="utilities"><span className="language"><Icon name="globe"/> English</span><button onClick={toggleLite} aria-pressed={lite}>Low bandwidth{lite ? ': on' : ''}</button><button aria-expanded={search} aria-controls="site-search" onClick={() => { setSearch(!search); setOpenMenu(null); }}>Search <Icon name="search"/></button></div>
      <button className="mobile-toggle" aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} aria-controls="primary-navigation" onClick={() => {setMobile(!mobile);setOpenMenu(null);}}><Icon name={mobile ? 'close' : 'menu'}/></button>
      <nav id="primary-navigation" className={mobile ? 'navigation is-open' : 'navigation'} aria-label="Primary navigation">
        {navigation.map((item, i) => <div className="nav-item" key={item.name}>
          <button className={currentGroup === i ? 'is-current' : ''} ref={el => {menuButtons.current[i] = el;}} aria-expanded={openMenu === i} aria-controls={`mega-${i}`} onClick={() => {setOpenMenu(openMenu === i ? null : i);setSearch(false);}}>{item.name}<Icon className={openMenu === i ? 'rotate-up' : 'rotate-down'}/></button>
          <div id={`mega-${i}`} className="mega" hidden={openMenu !== i}>
            <div className="mega-links"><h2>{item.name}</h2>{item.links.map(([label, path]) => <a href={link(path)} key={path}>{label}</a>)}</div>
            {!lite && <a className="mega-feature" href={link(item.href)}><Photo name={item.image} alt="APIN's people and public health work"/><span>{item.feature}<Icon/></span></a>}
          </div>
        </div>)}
      </nav>
      <form id="site-search" className="search-panel" hidden={!search} action="/search" method="get"><label htmlFor="query">Search APIN</label><div><input ref={searchInput} id="query" name="q" type="search" placeholder="Stories, research, opportunities…" required/><button className="pill" type="submit">Search<Icon name="search"/></button></div><small>Search our stories, expertise, people and publications.</small></form>
    </header>

    {children || <main id="main-content">
      <section className="hero arcs" aria-labelledby="hero-title"><div className="shell hero-copy"><h1 id="hero-title">Advancing health.<br/>Transforming lives.</h1><p>Strengthening healthcare delivery, accelerating disease control and building resilient health systems in Nigeria.</p><CTA href={link('success-stories')}>Our stories</CTA></div></section>
      <section className="introduction" aria-labelledby="about-heading">
        <div className="shell">
          {!lite && <figure className="hero-photo"><Photo name="outreach" hero alt="APIN outreach workers speaking with a woman outside her home in a rural community."/><figcaption>Reaching communities with care. Photograph from APIN Public Health Initiatives.</figcaption></figure>}
          <div className="about-card"><h2 id="about-heading">Who we are</h2><p>APIN Public Health Initiatives is a Nigerian non-governmental organisation dedicated to strengthening healthcare delivery, accelerating disease control and building resilient health systems.</p><a className="text-link" href={link('our-story-2')}>Learn more about APIN<Icon/></a></div>
        </div>
      </section>

      <section className="feature-section" aria-label="Featured stories" aria-roledescription="carousel"><div className="shell feature-grid">
        <div className="feature-copy" aria-live="polite" aria-atomic="true"><p className="eyebrow">{current.label}</p><h2>{current.title}</h2><span className="accent-rule"/><p>{current.body}</p><a className="text-link" href={link(current.href)}>Explore the story<Icon/></a></div>
        {!lite && <div className="ring-photo"><Photo name={current.image} alt={current.alt}/></div>}
      </div><div className="shell carousel-bottom"><div className="arrow-controls"><button aria-label="Previous featured story" onClick={() => setFeature((feature + features.length - 1) % features.length)}><Icon className="back"/></button><button aria-label="Next featured story" onClick={() => setFeature((feature + 1) % features.length)}><Icon/></button><span className="slide-count">{feature + 1} / {features.length}</span></div><div className="progress-track" aria-hidden="true"><span style={{ width: `${100 / features.length}%`, transform: `translateX(${feature * 100}%)` }}/></div></div><Waves/></section>

      <section className="reach" aria-labelledby="reach-heading"><div className="shell reach-grid"><div className="reach-copy"><p className="eyebrow">Rooted in Nigeria</p><h2 id="reach-heading">Local knowledge.<br/>Lasting change.</h2><p>Working with communities, healthcare workers and partners to strengthen public health systems.</p><CTA href={link('our-expertise-2')} outline>Explore our work</CTA></div><div className="map-wrap"><svg className="nigeria-map" viewBox="0 0 790 650" role="img" aria-label="Outline of Nigeria with APIN headquarters in Abuja"><path d={nigeriaPath} className="country"/><circle cx="310" cy="309" r="22" className="map-halo"/><circle cx="310" cy="309" r="7" className="map-dot"/><text x="339" y="308">Abuja</text><text className="map-sub" x="339" y="331">APIN headquarters</text></svg><p className="map-caption">Nigeria · Our home, our commitment</p></div></div></section>

      <section className="video-feature feature-section" aria-labelledby="video-heading"><div className="shell feature-grid reverse">
        {!lite && <a className="ring-photo film-photo" href={youtube} aria-label="Watch videos on APIN’s official YouTube channel"><Photo name="symposium" alt="APIN's public health symposium, bringing together delegates and public health leaders."/><span className="play-button"><Icon name="play"/></span></a>}
        <div className="feature-copy"><p className="eyebrow">APIN at 25</p><h2 id="video-heading">A journey of purpose.<br/>A future of possibility.</h2><span className="accent-rule"/><p>In June 2026, APIN marked 25 years of public health work in Nigeria with a symposium, the launch of <em>Catalysts of Impact</em> and a Silver Impact Gala in Abuja.</p><a className="text-link" href={youtube}>Watch APIN on YouTube<Icon/></a></div>
      </div><Waves/></section>

      <section className="news-section" aria-labelledby="news-heading"><div className="shell"><h2 id="news-heading">What’s happening at APIN</h2></div><div className="news-track" ref={newsTrack} onScroll={e => {const t=e.currentTarget;setNewsPosition(t.scrollLeft / Math.max(1,t.scrollWidth-t.clientWidth));}}>
        <div className="news-intro"><p>From our communities to the conversations shaping public health. Discover the people, partnerships and ideas behind our work.</p><CTA href={link('apin-news')}>Explore our news</CTA></div>
        {news.map(item => <article className="news-card" key={item.title}><a href={link(item.href)}>{!lite && <Image src={item.image} alt={item.alt} width={800} height={533} sizes="(max-width: 700px) 85vw, 30vw"/>}<div className="news-card-copy"><span>{item.category}</span><h3>{item.title}</h3><time dateTime={item.date}>{new Date(item.date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}</time></div></a></article>)}
      </div><div className="shell news-controls"><div className="arrow-controls"><button aria-label="Previous news items" disabled={newsPosition < .01} onClick={() => advanceNews(-1)}><Icon className="back"/></button><button aria-label="Next news items" disabled={newsPosition > .99} onClick={() => advanceNews(1)}><Icon/></button></div><div className="progress-track" aria-hidden="true"><span style={{width:`${20+newsPosition*80}%`}}/></div></div></section>

      <section className={`action-panels ${activePanel ? `active-${activePanel}` : ''}`} aria-label="Get involved" onMouseLeave={() => setActivePanel(null)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node | null))setActivePanel(null);}}>
        <article className="action-panel team arcs" onMouseEnter={()=>setActivePanel('team')} onFocus={()=>setActivePanel('team')}><div className="action-copy"><h2>Join our team</h2><p>Bring your experience, curiosity and commitment to public health. Explore opportunities to work with APIN.</p><CTA href={link('apin-careers')} outline>Work with us</CTA></div>{!lite && <div className="arch-photo"><Photo name="research" alt="APIN researchers and public health professionals working together."/></div>}</article>
        <article className="action-panel partner arcs" onMouseEnter={()=>setActivePanel('partner')} onFocus={()=>setActivePanel('partner')}><div className="action-copy"><h2>Become a partner</h2><p>Connect with APIN to explore how we can work together to strengthen healthcare and expand access to quality care.</p><CTA href={link('contact-apin')} outline>Partner with us</CTA></div>{!lite && <div className="arch-photo"><Photo name="partner" alt="APIN leaders meeting with public health partners."/></div>}</article>
      </section>
    </main>}

    <footer className="footer"><div className="footer-grid"><div className="footer-about"><Link href="/" aria-label="APIN home"><Image src="/assets/official/logo.webp" width={110} height={110} alt="APIN Public Health Initiatives"/></Link><p>Strengthening health systems, driving disease control and expanding access to quality healthcare in underserved communities.</p></div>
      <div className="footer-links"><div><a href={link('our-story-2')}>About APIN</a><a href={link('our-expertise-2')}>Our expertise</a><a href={link('contact-apin')}>Partner with us</a><a href={link('apin-careers')}>Careers</a><a href={link('contact-apin')}>Contact us</a></div><div><a href={link('apin-articles')}>Research & articles</a><a href={link('apin-news')}>News</a><a href={link('events')}>Events</a><a href={link('apin-newsletter')}>Newsletters</a><a href={link('apin-institutional-review-board')}>Institutional Review Board</a></div><address><strong>Corporate headquarters</strong><br/>Plot 1551, APO Resettlement,<br/>Zone E, APO, FCT, Abuja<br/><br/><a href={link('contact-apin')}>Office details & enquiries</a></address></div>
      <div className="footer-connect"><h2>Connect</h2><p>Stay informed about APIN’s work, research and public health updates.</p><CTA href={link('apin-newsletter')}>Read our newsletters</CTA><SocialLinks/></div>
    </div><div className="footer-bottom"><span>© {new Date().getFullYear()} APIN Public Health Initiatives</span><button onClick={()=>setPreferences(true)}>Privacy & preferences</button><span><Link href="/privacy">Privacy</Link> · <Link href="/cookies">Cookies</Link> · <Link href="/terms">Terms</Link></span></div></footer>
    <button ref={settingsButton} className="preferences-button" aria-label="Privacy and bandwidth preferences" onClick={()=>setPreferences(true)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6Z"/><path d="m8 12 3 3 5-6"/></svg></button>
    <dialog ref={settingsDialog} className="preferences-dialog" aria-labelledby="preferences-heading" onCancel={()=>setPreferences(false)} onClose={()=>{setPreferences(false);settingsButton.current?.focus();}}><button className="dialog-close" onClick={()=>setPreferences(false)} aria-label="Close preferences"><Icon name="close"/></button><h2 id="preferences-heading">Your preferences</h2><p>This local preview does not load analytics or advertising cookies. It saves only your low-bandwidth preference when you change it.</p><p>Low-bandwidth mode omits editorial photographs from the page before it loads.</p><button className="pill" onClick={toggleLite}>{lite ? 'Show photographs' : 'Enable low bandwidth'}</button></dialog>
  </div>;
}


