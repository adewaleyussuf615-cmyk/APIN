import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Image src="/assets/brand/logo-light.webp" alt="APIN Public Health Initiatives" width={547} height={533} />
          <p>[PLACEHOLDER: APIN mission line]</p>
          <Link className="footer-newsletter" href="/newsletter">Get updates from APIN <span aria-hidden="true">→</span></Link>
        </div>
        <div>
          <h2>About APIN</h2>
          <Link href="/about/our-story">Our story</Link>
          <Link href="/about">About APIN</Link>
          <Link href="/about/leadership">Leadership</Link>
          <Link href="/about/governance">Governance</Link>
        </div>
        <div>
          <h2>Our work</h2>
          <Link href="/what-we-do">What we do</Link>
          <Link href="/research">Research</Link>
          <Link href="/impact">Impact</Link>
          <Link href="/resources">Resources</Link>
        </div>
        <div>
          <h2>Get involved</h2>
          <Link href="/partner">Partner</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-connect">
          <h2>Connect</h2>
          <p><strong>Office</strong><br />[PLACEHOLDER: APIN office address]</p>
          <p><strong>Social</strong><br />[PLACEHOLDER: APIN social channels]</p>
          <Link href="/contact">Contact APIN <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© APIN Public Health Initiatives</span>
        <div>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/cookies">Cookies</Link>
        </div>
      </div>
    </footer>
  );
}
