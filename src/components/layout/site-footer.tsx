import Link from "next/link";
import { infoPages } from "@/lib/utils/routes";
import type { StoreContent } from "@/types/catalog";

export function SiteFooter({ content, preview }: { content: StoreContent; preview: boolean }) {
  const { brand, social, footer } = content;
  return <footer className="site-footer"><div className="wrap">
    <div className="footer-grid">
      <div className="footer-brand"><Link href="/"><img src="/images/parv-logo.webp" alt={brand} className="footer-logo" /></Link><p>Indian mukhwas for the end of a good meal.</p></div>
      <nav aria-label="Footer shop"><h2>Shop</h2><Link href="/shop/">All products</Link><Link href="/#collections">Collections</Link><Link href="/#combos">Combos and gifting</Link></nav>
      <nav aria-label="Footer brand"><h2>About</h2><Link href="/about-us/">Our story</Link><Link href="/contact-us/">Contact</Link>{social.href && <a href={social.href}>Instagram</a>}{footer.email && <a href={`mailto:${footer.email}`}>Email us</a>}</nav>
      <nav aria-label="Policies"><h2>Policies</h2>{Object.entries(infoPages).slice(2).map(([slug, { title }]) => <Link key={slug} href={`/${slug}/`}>{title}</Link>)}</nav>
    </div>
    <div className="footer-bottom">© {brand}{preview && <span>Storefront preview · sample catalog</span>}</div>
  </div></footer>;
}
