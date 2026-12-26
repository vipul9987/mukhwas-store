import Link from "next/link";
import type { StoreContent } from "@/types/catalog";
import { HeroCarousel } from "./hero-carousel";
import { CategoryCarousel } from "./category-carousel";
import { ArrivalsCarousel } from "./arrivals-carousel";
import { BestsellerCards } from "./bestseller-cards";
import { ReviewCarousel } from "./review-carousel";
import { FaqAccordion } from "./faq-accordion";
import { ReelsSection } from "./reels-section";
import { Newsletter } from "./newsletter";

const heroSlides = [
  {
    image: "/banners/shahi-gulab-hero.webp",
    title: "Shahi Gulab\nMukhwas",
    body: "A fragrant pink mukhwas with rose petals and fennel seeds. Sweet, floral, refreshing.",
    cta: "Shop Shahi Gulab",
    href: "/products/shahi-gulab-mukhwas/",
  },
  {
    image: "/banners/jodhpuri-hero.webp",
    title: "Jodhpuri\nMukhwas",
    body: "A robust Rajasthani-style blend of whole spices, seeds, and aromatic herbs.",
    cta: "Shop Jodhpuri",
    href: "/products/jodhpuri-mukhwas/",
  },
  {
    image: "/banners/mumbaiya-hero.webp",
    title: "Mumbaiya\nMukhwas",
    body: "A colourful mix of sweet and savoury seeds inspired by the streets of Mumbai.",
    cta: "Shop Mumbaiya",
    href: "/products/mumbaiya-mukhwas/",
  },
];

const shopCategories = [
  { id: "sweet", name: "Sweet Mukhwas", image: "/products/shahi-gulab-mukhwas/bottle-front.webp", color: "#FCE9E5", href: "/collections/mukhwas/" },
  { id: "salted", name: "Salted Mukhwas", image: "/products/jodhpuri-mukhwas/bottle-front.webp", color: "#F2E2CB", href: "/collections/mukhwas/" },
  { id: "paan", name: "Paan & Supari", image: "/products/rasili-supari/bottle-front.webp", color: "#F2DDD0", href: "/collections/supari/" },
  { id: "combos", name: "Combos & Gifts", image: "/products/mumbaiya-mukhwas/bottle-front.webp", color: "#E9EDDF", href: "/collections/combos/" },
];

const newArrivalIds = ["rasili-supari", "dilkhus-mukhwas", "podina-vati", "nimbu-vati"];

const bestsellerBackdrops: Record<string, string> = {
  "shahi-gulab-mukhwas": "/products/shahi-gulab-mukhwas/bestseller-card.webp",
  "jodhpuri-mukhwas": "/products/jodhpuri-mukhwas/bestseller-card.webp",
};

const bestsellerShades: Record<string, string> = {
  "shahi-gulab-mukhwas": "#FCE0E6",
  "jodhpuri-mukhwas": "#F2E2CB",
};

const customerReels = [
  { id: "reel-1", thumbnail: "/products/shahi-gulab-mukhwas/bottle-front.webp", title: "Shahi Gulab unboxing", href: "https://instagram.com/parvmukhwas" },
  { id: "reel-2", thumbnail: "/products/jodhpuri-mukhwas/bottle-front.webp", title: "Jodhpuri taste test", href: "https://instagram.com/parvmukhwas" },
  { id: "reel-3", thumbnail: "/products/dilkhus-mukhwas/bottle-front.webp", title: "Dilkhus Mukhwas review", href: "https://instagram.com/parvmukhwas" },
  { id: "reel-4", thumbnail: "/products/mumbaiya-mukhwas/bottle-front.webp", title: "Mumbaiya Mukhwas ASMR", href: "https://instagram.com/parvmukhwas" },
  { id: "reel-5", thumbnail: "/products/rasili-supari/bottle-front.webp", title: "Rasili Supari first bite", href: "https://instagram.com/parvmukhwas" },
  { id: "reel-6", thumbnail: "/products/podina-vati/bottle-front.webp", title: "Podina Vati fresh crunch", href: "https://instagram.com/parvmukhwas" },
];

const faqItems = [
  {
    question: "Which mukhwas should I try first?",
    answer: "Try Shahi Gulab for a sweet floral taste or Jodhpuri for a savoury crunch. Both are bestsellers and a great starting point.",
  },
  {
    question: "How much does shipping cost?",
    answer: "We offer free shipping on orders above ₹499. For orders below ₹499, a flat shipping fee of ₹49 applies. We ship across India.",
  },
  {
    question: "When will my order arrive?",
    answer: "Orders are dispatched within 1–2 business days. Standard delivery takes 4–7 business days depending on your location. Metro cities typically receive orders within 3–5 days.",
  },
  {
    question: "What if my order arrives damaged?",
    answer: "If you receive a damaged or incorrect product, please contact us within 48 hours of delivery with photos and we'll arrange a replacement or refund.",
  },
];

export function Homepage({ content, preview }: { content: StoreContent; preview: boolean }) {
  const { products, reviews } = content;
  const arrivals = newArrivalIds.map(id => products.find(p => p.id === id)).filter((p): p is NonNullable<typeof p> => !!p);
  const bestsellers = [products.find(p => p.id === "shahi-gulab-mukhwas"), products.find(p => p.id === "jodhpuri-mukhwas")].filter((p): p is NonNullable<typeof p> => !!p);
  const comboProducts = ["shahi-gulab-mukhwas", "dilkhus-mukhwas", "mumbaiya-mukhwas"];
  const comboBottles = comboProducts.map(id => products.find(p => p.id === id)?.photos?.[0]?.src).filter(Boolean) as string[];

  return <>
    <main id="main">
      {/* 2. Hero Carousel */}
      <HeroCarousel slides={heroSlides} />

      {/* 3. Delivery Strip — marquee */}
      <div className="delivery-strip">
        <div className="delivery-marquee">
          <div className="delivery-marquee-track">
            {[...Array(2)].map((_, i) => <div key={i} className="delivery-marquee-set" aria-hidden={i > 0}>
              <span>Free shipping above ₹499</span>
              <span className="delivery-sep" aria-hidden="true">✦</span>
              <span>Dispatch in 1–2 business days</span>
              <span className="delivery-sep" aria-hidden="true">✦</span>
              <span>India-wide delivery</span>
              <span className="delivery-sep" aria-hidden="true">✦</span>
              <span>100% vegetarian</span>
              <span className="delivery-sep" aria-hidden="true">✦</span>
              <span>No artificial colours</span>
              <span className="delivery-sep" aria-hidden="true">✦</span>
              <span>Freshly packed to order</span>
              <span className="delivery-sep" aria-hidden="true">✦</span>
              <span>Easy returns within 7 days</span>
              <span className="delivery-sep" aria-hidden="true">✦</span>
            </div>)}
          </div>
        </div>
      </div>

      {/* 4. Shop by Category */}
      <section className="hp-section wrap" aria-labelledby="cat-title">
        <h2 id="cat-title" className="hp-heading">Shop by Category</h2>
        <CategoryCarousel categories={shopCategories} />
      </section>

      {/* 5. New Arrivals */}
      {arrivals.length > 0 && <section className="hp-section wrap" aria-labelledby="arrivals-title">
        <h2 id="arrivals-title" className="hp-heading">New Arrivals</h2>
        <ArrivalsCarousel products={arrivals} />
      </section>}

      {/* 6. Combos Promotional Banner */}
      <section className="hp-section wrap">
        <div className="combos-banner">
          <div className="combos-banner-copy">
            <h2><span>Save more, taste more</span>Mukhwas Combos</h2>
            <p>Get Shahi Gulab, Dilkhus &amp; Mumbaiya together at a special combo price. The perfect way to explore our range.</p>
            <Link className="combos-banner-cta" href="/collections/combos/">Shop combos <span aria-hidden="true">→</span></Link>
          </div>
          <div className="combos-banner-bottles">
            {comboBottles.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt="" loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Our Bestsellers */}
      {bestsellers.length > 0 && <section className="hp-section wrap" aria-labelledby="best-title">
        <h2 id="best-title" className="hp-heading">Our Bestsellers</h2>
        <BestsellerCards products={bestsellers} backdrops={bestsellerBackdrops} shades={bestsellerShades} />
        <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
          <Link className="text-link" href="/shop/">View all products <span aria-hidden="true">→</span></Link>
        </div>
      </section>}

      {/* 8. Customer Reviews */}
      {(reviews.length > 0 || preview) && <section className="reviews-section" aria-labelledby="reviews-title">
        <div className="wrap">
          <div className="reviews-head">
            <h2 id="reviews-title" className="hp-heading" style={{ marginBottom: 0 }}>What Our Customers Say</h2>
          </div>
          {reviews.length > 0
            ? <ReviewCarousel reviews={reviews.map(r => ({ quote: r.quote, author: r.author }))} />
            : <p className="section-note">Customer reviews will appear here.</p>}
        </div>
      </section>}

      {/* 9. FAQ */}
      <section className="hp-section wrap" aria-labelledby="faq-title">
        <h2 id="faq-title" className="hp-heading">Frequently Asked Questions</h2>
        <FaqAccordion items={faqItems} />
      </section>

      {/* 10. Customer Reels */}
      <section className="hp-section wrap" aria-labelledby="reels-title">
        <h2 id="reels-title" className="hp-heading">Follow Us on Instagram</h2>
        <p className="reels-subtitle">Watch our latest reels and customer stories</p>
        <ReelsSection reels={customerReels} />
      </section>
    </main>

    {/* 11. Newsletter */}
    <section className="newsletter"><div className="wrap newsletter-inner">
      <div className="newsletter-icon" aria-hidden="true"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 4L12 13 2 4"/></svg></div>
      <div><h2>Stay Connected with Mr Parv</h2><p>Get the latest updates, new launches and special offers.</p></div><Newsletter />
    </div></section>
  </>;
}
