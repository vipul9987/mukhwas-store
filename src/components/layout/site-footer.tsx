import Link from "next/link";
import { infoPages } from "@/lib/utils/routes";
import type { StoreContent } from "@/types/catalog";

const ChevronRight = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>;

export function SiteFooter({ content, preview }: { content: StoreContent; preview: boolean }) {
  const { social } = content;
  return <footer className="site-footer"><div className="wrap">
    <div className="footer-grid">
      <div className="footer-brand">
        <Link href="/"><img src="/images/parv-logo.webp" alt="Mr Parv" className="footer-logo" /></Link>
        <h3 className="footer-business">Jodhawat Enterprises</h3>
        <div className="footer-details">
          <p><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> Hanuman Colony, Near HDFC Bank, Ranakpur Road, Sadri, 306702 Pali (Raj.)</p>
          <p><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 4L12 13 2 4"/></svg> <a href="mailto:parvjodhawat@gmail.com">parvjodhawat@gmail.com</a></p>
          <p><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg> <a href="tel:+919829505902">Customer Care: 9829505902</a></p>
        </div>
        <p className="footer-fssai">FSSAI Lic No. 12225036000131</p>
      </div>
      <div className="footer-nav-cols">
        <nav aria-label="Footer shop">
          <h2><svg width="18" height="18" viewBox="0 0 24 24" fill="var(--green)" stroke="none"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6zM3 6h18M16 10a4 4 0 0 1-8 0" /><rect x="3" y="6" width="18" height="14" rx="2" fill="none" stroke="var(--green)" strokeWidth="2"/><path d="M16 10a4 4 0 0 1-8 0" fill="none" stroke="var(--green)" strokeWidth="2"/><line x1="3" y1="6" x2="21" y2="6" stroke="var(--green)" strokeWidth="2"/></svg> Shop</h2>
          <Link href="/shop/">All products <ChevronRight /></Link>
          <Link href="/#collections">Collections <ChevronRight /></Link>
          <Link href="/#combos">Combos and gifting <ChevronRight /></Link>
        </nav>
        <nav aria-label="Footer brand">
          <h2><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg> About</h2>
          <Link href="/about-us/">Our story <ChevronRight /></Link>
          <Link href="/contact-us/">Contact <ChevronRight /></Link>
          {social.href && <a href={social.href}>Instagram <ChevronRight /></a>}
          <a href="mailto:parvjodhawat@gmail.com">Email us <ChevronRight /></a>
        </nav>
        <nav aria-label="Policies">
          <h2><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> Policies</h2>
          {Object.entries(infoPages).slice(2).map(([slug, { title }]) => <Link key={slug} href={`/${slug}/`}>{title} <ChevronRight /></Link>)}
        </nav>
      </div>
    </div>
    <div className="footer-bottom">
      <div className="footer-socials">
        {social.href && <a href={social.href} aria-label="Instagram"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>}
        <a href="https://facebook.com" aria-label="Facebook"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
        <a href="https://youtube.com" aria-label="YouTube"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg></a>
        <a href="https://pinterest.com" aria-label="Pinterest"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.78 1.17-4.97 1.17-4.97s-.3-.6-.3-1.48c0-1.39.81-2.43 1.81-2.43.85 0 1.26.64 1.26 1.41 0 .86-.55 2.14-.83 3.33-.24 1 .5 1.81 1.48 1.81 1.78 0 3.14-1.87 3.14-4.58 0-2.39-1.72-4.07-4.18-4.07-2.85 0-4.52 2.13-4.52 4.34 0 .86.33 1.78.74 2.28.08.1.09.19.07.29-.08.31-.25 1-.28 1.14-.05.19-.15.23-.35.14-1.31-.61-2.13-2.52-2.13-4.06 0-3.31 2.41-6.36 6.94-6.36 3.65 0 6.48 2.6 6.48 6.07 0 3.62-2.28 6.54-5.46 6.54-1.07 0-2.07-.55-2.41-1.21l-.66 2.5c-.24.91-.88 2.05-1.32 2.75A10 10 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg></a>
      </div>
      <span className="footer-copy">© 2026 Mr Parv. All Rights Reserved.</span>
      {preview && <span>Storefront preview · sample catalog</span>}
    </div>
  </div></footer>;
}
