"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LowBandwidthToggle } from "./LowBandwidthToggle";

const primaryLinks = [
  { label: "About", href: "/about", children: [{ label: "Our story", href: "/about/our-story" }, { label: "25 years", href: "/about/25-years" }, { label: "Leadership", href: "/about/leadership" }, { label: "Governance", href: "/about/governance" }] },
  { label: "What we do", href: "/what-we-do", children: [{ label: "Strategic information", href: "/what-we-do/strategic-information-digital-health" }, { label: "Clinical care", href: "/what-we-do/integrated-clinical-care-community" }, { label: "Health systems", href: "/what-we-do/health-systems-strengthening" }] },
  { label: "Research", href: "/research", children: [{ label: "Themes", href: "/research/themes" }, { label: "Studies", href: "/research/studies" }, { label: "Publications", href: "/research/publications" }] },
  { label: "Impact", href: "/impact", children: [{ label: "At a glance", href: "/impact/at-a-glance" }, { label: "Impact explorer", href: "/impact/explorer" }] },
  { label: "Stories", href: "/stories", children: [{ label: "Latest stories", href: "/stories" }, { label: "News", href: "/news" }, { label: "Events", href: "/events" }] },
  { label: "Partner", href: "/partner", children: [{ label: "Funders", href: "/partner/funders" }, { label: "Governments", href: "/partner/governments" }, { label: "Researchers", href: "/partner/researchers" }, { label: "Enquire", href: "/partner/enquire" }] },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <div className="utility-bar">
          <div className="utility-inner">
            <Link href="/search">Search</Link>
            <span aria-hidden="true">·</span>
            <span>English</span>
            <span aria-hidden="true">·</span>
            <LowBandwidthToggle />
          </div>
        </div>
        <div className="header-inner">
          <Link className="brand-link" href="/" aria-label="APIN Public Health Initiatives home">
            <Image src="/assets/brand/logo.webp" alt="APIN Public Health Initiatives" width={547} height={533} priority />
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {primaryLinks.map((item) => (
              <div className="nav-item" key={item.href}>
                <Link href={item.href} aria-haspopup="true">{item.label}</Link>
                <div className="mega-menu">
                  <Link className="mega-overview" href={item.href}>Overview <span aria-hidden="true">→</span></Link>
                  {item.children.map((child) => <Link key={child.href} href={child.href}>{child.label}</Link>)}
                </div>
              </div>
            ))}
          </nav>
          <Link className="header-enquire" href="/partner/enquire">Contact</Link>
          <button className="menu-button" type="button" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>
            <span className="sr-only">Toggle navigation</span>
            <span aria-hidden="true">{open ? "Close" : "Menu"}</span>
          </button>
        </div>
        {open ? (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
            {primaryLinks.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}
            <Link href="/partner/enquire" onClick={() => setOpen(false)}>Contact</Link>
          </nav>
        ) : null}
      </header>
    </>
  );
}
