import Link from "next/link";
import type { Category, StoreContent } from "@/types/catalog";
import { Media } from "@/components/ui/media";
import { ProductCard } from "@/components/products/product-card";
import { ProductCarousel } from "@/components/products/product-lists";
import { Newsletter } from "./newsletter";
import { TestimonialSlider } from "./testimonial-slider";

const categoryMeta: Record<string, { image: string; label: string }> = {
  mukhwas: { image: "/products/shahi-gulab-mukhwas/bottle-front.webp", label: "Mukhwas" },
  goli: { image: "/products/jeera-goli/bottle-front.webp", label: "Goli & Vati" },
  supari: { image: "/products/rasili-supari/bottle-front.webp", label: "Supari" },
  combos: { image: "/products/mumbaiya-mukhwas/bottle-front.webp", label: "Combos & Gifts" },
};

function CategoryTile({ category }: { category: Category }) {
  const meta = categoryMeta[category.id];
  return <Link className="cat-tile" href={`/collections/${category.id}/`}>
    <div className="cat-tile-img" style={{ backgroundColor: category.color }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={meta?.image ?? ""} alt={category.name} loading="lazy" />
    </div>
    <h3>{meta?.label ?? category.name}</h3>
  </Link>;
}

export function Homepage({ content, preview }: { content: StoreContent; preview: boolean }) {
  const { brand, hero, categories, products, reviews, social } = content;
  const combos = products.filter(p => p.category === "combos");
  const bestsellers = products.filter(p => p.category !== "combos");

  return <>
    <main id="main">
      {/* Hero */}
      <section className="hero" aria-labelledby="hero-title">
        {(hero.desktopImage || hero.mobileImage)
          ? <picture className="hero-image">
              {hero.mobileImage && <source media="(max-width: 740px)" srcSet={hero.mobileImage} />}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={hero.desktopImage ?? hero.mobileImage} alt="" fetchPriority="high" />
            </picture>
          : <div className="hero-art" aria-hidden="true"><span className="hero-disc" /><span className="hero-pack first"><b>{brand}.</b><small>FENNEL BLEND</small></span><span className="hero-pack second"><b>{brand}.</b><small>ROASTED SEEDS</small></span><span className="hero-pack third"><b>{brand}.</b><small>ROSE BLEND</small></span></div>}
        <div className="wrap hero-inner"><div>
          <h1 id="hero-title">{hero.title}</h1><p>{hero.body}</p>
          <a className="btn" href="/shop/">Shop mukhwas <span aria-hidden="true">↗</span></a>
        </div></div>
      </section>

      {/* Category Tiles */}
      {categories.length > 0 && <section className="section wrap" aria-labelledby="cat-title">
        <h2 id="cat-title">Find Your Perfect Mukhwas</h2>
        <p className="section-subtitle">From sweet to savoury, explore our range of mouth fresheners and digestives.</p>
        <div className="cat-tiles">{categories.map(c => <CategoryTile key={c.id} category={c} />)}</div>
      </section>}

      {/* Bestsellers */}
      {bestsellers.length > 0 && <section className="section bestsellers-section" aria-labelledby="best-title">
        <div className="wrap">
          <h2 id="best-title">Our Bestsellers</h2>
          <p className="section-subtitle">Loved by thousands across India — try our most popular blends.</p>
          <div className="product-grid">{bestsellers.slice(0, 8).map(p => <ProductCard key={p.id} product={p} />)}</div>
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <Link className="btn btn-outline" href="/shop/">View all products <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>}

      {/* Combos */}
      {combos.length > 0 && <section className="section wrap" id="combos">
        <h2>Combos & Gift Sets</h2>
        <p className="section-subtitle">Curated sets for tasting, sharing, and gifting — save more when you bundle.</p>
        <ProductCarousel products={combos} label="Mukhwas combos" />
      </section>}

      {/* Why Parv */}
      <section className="why-section">
        <div className="wrap">
          <h2>Why Parv?</h2>
          <div className="why-grid">
            <div className="why-card">
              <span className="why-icon" aria-hidden="true">&#10024;</span>
              <h3>Premium Ingredients</h3>
              <p>Handpicked whole spices, seeds, and natural flavours in every blend.</p>
            </div>
            <div className="why-card">
              <span className="why-icon" aria-hidden="true">&#127807;</span>
              <h3>100% Vegetarian</h3>
              <p>All products are pure vegetarian and made with care.</p>
            </div>
            <div className="why-card">
              <span className="why-icon" aria-hidden="true">&#128230;</span>
              <h3>Fresh & Sealed</h3>
              <p>Every bottle is sealed fresh to preserve aroma and crunch.</p>
            </div>
            <div className="why-card">
              <span className="why-icon" aria-hidden="true">&#128666;</span>
              <h3>All-India Delivery</h3>
              <p>Free shipping above &#8377;499. Dispatched within 1-2 days.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      {(reviews.length > 0 || preview) && <section className="section wrap"><h2>What Our Customers Say</h2>
        <p className="section-subtitle">Real reviews from real mukhwas lovers.</p>
        {reviews.length ? <TestimonialSlider reviews={reviews} />
          : <p className="section-note">Customer reviews will appear here.</p>}
      </section>}

      {/* Instagram */}
      {(social.images.length > 0 || social.href || preview) && <section className="section wrap"><h2>Follow Us on Instagram</h2>
        <p className="section-subtitle">Join our community of mukhwas lovers.</p>
        <div className="social-grid">{social.images.length
          ? social.images.map(image => <Media key={image.src} src={image.src} alt={image.alt} />)
          : ["var(--cream)", "var(--green-tint)", "var(--peach)", "var(--light)"].map(color => <Media key={color} alt="" color={color} />)}</div>
        {social.href && <a className="text-link" href={social.href}>Visit Instagram ↗</a>}
      </section>}
    </main>

    {/* Newsletter */}
    <section className="newsletter"><div className="wrap newsletter-inner">
      <div><h2>Good things in your inbox</h2><p>News about new blends, gift sets and offers.</p></div><Newsletter />
    </div></section>

  </>;
}
