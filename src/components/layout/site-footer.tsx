import Link from "next/link";
import { infoPages } from "@/lib/utils/routes";
import type { StoreContent } from "@/types/catalog";

export function SiteFooter({ content, preview }: { content: StoreContent; preview: boolean }) {
  const { brand, social } = content;
  return <footer className="site-footer"><div className="wrap">
    <div className="footer-grid">
      <div className="footer-brand">
        <Link href="/"><img src="/images/parv-logo.webp" alt={brand} className="footer-logo" /></Link>
        <p>Jodhawat Enterprises</p>
        <p className="footer-address">Hanuman Colony, Near HDFC Bank, Ranakpur Road, Sadri, 306702 Pali (Raj.)</p>
        <p className="footer-contact"><a href="mailto:parvjodhawat@gmail.com">parvjodhawat@gmail.com</a></p>
        <p className="footer-contact"><a href="tel:+919829505902">Customer Care: 9829505902</a></p>
        <p className="footer-fssai">FSSAI Lic No. 12225036000131</p>
      </div>
      <nav aria-label="Footer shop"><h2>Shop</h2><Link href="/shop/">All products</Link><Link href="/#collections">Collections</Link><Link href="/#combos">Combos and gifting</Link></nav>
      <nav aria-label="Footer brand"><h2>About</h2><Link href="/about-us/">Our story</Link><Link href="/contact-us/">Contact</Link>{social.href && <a href={social.href}>Instagram</a>}<a href="mailto:parvjodhawat@gmail.com">Email us</a></nav>
      <nav aria-label="Policies"><h2>Policies</h2>{Object.entries(infoPages).slice(2).map(([slug, { title }]) => <Link key={slug} href={`/${slug}/`}>{title}</Link>)}</nav>
    </div>
    <div className="footer-bottom">© {brand}{preview && <span>Storefront preview · sample catalog</span>}</div>
  </div></footer>;
}
