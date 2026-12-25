import Link from "next/link";
import type { Product, StoreContent } from "@/types/catalog";
import { Media } from "@/components/ui/media";
import { ProductCard } from "@/components/products/product-card";
import { ProductCarousel } from "@/components/products/product-lists";
import { Newsletter } from "./newsletter";
import { TestimonialSlider } from "./testimonial-slider";

const homepageCategories = [
  {
    id: "natural-mukhwas",
    title: "Natural Mukhwas",
    description: "Traditional seed blends roasted and crafted with whole spices — earthy, crunchy, and naturally digestive.",
    color: "#F2E2CB",
    shopLink: "/shop/?collection=mukhwas",
    productIds: ["jodhpuri-mukhwas", "digestive-mukhwas", "gujarati-mukhwas"],
  },
  {
    id: "mouth-fresheners",
    title: "Mouth Fresheners",
    description: "Colourful, sweet, and refreshing mukhwas blends — the perfect end to every meal.",
    color: "#FCE9E5",
    shopLink: "/shop/?collection=mukhwas",
    productIds: ["dilkhus-mukhwas", "mumbaiya-mukhwas", "shahi-gulab-mukhwas"],
  },
  {
    id: "after-meal-digestives",
    title: "After-Meal Digestives",
    description: "Tangy goli and vati tablets made with real spices — cumin, pomegranate, mint, lemon, and hing for natural digestion.",
    color: "#D0E2D0",
    shopLink: "/shop/?collection=goli",
    productIds: ["hing-peda", "anar-dana-goli", "jeera-goli", "nimbu-vati", "podina-vati"],
  },
  {
    id: "supari-mukhwas",
    title: "Supari Mukhwas",
    description: "Classic supari varieties with a refreshing, naturally sweet bite — a timeless after-meal tradition.",
    color: "#F2DDD0",
    shopLink: "/shop/?collection=supari",
    productIds: ["khajur-supari", "rasili-supari"],
  },
];

function CategoryShowcase({ cat, products }: { cat: typeof homepageCategories[number]; products: Product[] }) {
  const items = cat.productIds.map(id => products.find(p => p.id === id)).filter((p): p is Product => !!p);
  if (!items.length) return null;

  return <section className="category-showcase" style={{ "--cat-color": cat.color } as React.CSSProperties}>
    <div className="wrap">
      <div className="category-showcase-head">
        <div>
          <h2>{cat.title}</h2>
          <p className="category-showcase-desc">{cat.description}</p>
        </div>
        <Link className="category-showcase-link" href={cat.shopLink}>Explore collection <span aria-hidden="true">→</span></Link>
      </div>
      <div className={`category-showcase-grid${items.length === 2 ? " two-col" : items.length >= 5 ? " five-col" : ""}`}>
        {items.map(product => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  </section>;
}

export function Homepage({ content, preview }: { content: StoreContent; preview: boolean }) {
  const { brand, hero, products, reviews, social } = content;
  const combos = products.filter(product => product.category === "combos");

  return <>
    <main id="main">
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

      {homepageCategories.map(cat => <CategoryShowcase key={cat.id} cat={cat} products={products} />)}

      {combos.length > 0 && <section className="section wrap" id="combos">
        <h2>Combos worth sharing</h2><ProductCarousel products={combos} label="Mukhwas combos" />
      </section>}

      {(reviews.length > 0 || preview) && <section className="section wrap"><h2>From our customers</h2>
        {reviews.length ? <TestimonialSlider reviews={reviews} />
          : <p className="section-note">Customer reviews will appear here.</p>}
      </section>}

      {(social.images.length > 0 || social.href || preview) && <section className="section wrap"><h2>Find us on Instagram</h2>
        <div className="social-grid">{social.images.length
          ? social.images.map(image => <Media key={image.src} src={image.src} alt={image.alt} />)
          : ["var(--cream)", "var(--green-tint)", "var(--peach)", "var(--light)"].map(color => <Media key={color} alt="" color={color} />)}</div>
        {social.href && <a className="text-link" href={social.href}>Visit Instagram ↗</a>}
      </section>}
    </main>

    <section className="newsletter"><div className="wrap newsletter-inner">
      <div><h2>Good things in your inbox</h2><p>News about new blends, gift sets and offers.</p></div><Newsletter />
    </div></section>

  </>;
}
