import Link from "next/link";
import { collectionPath } from "@/lib/utils/routes";
import type { Category, StoreContent } from "@/types/catalog";
import { Media } from "@/components/ui/media";
import { ProductGrid, ProductCarousel } from "@/components/products/product-lists";
import { Newsletter } from "./newsletter";

function CategoryCard({ category }: { category: Category }) {
  return <Link className="category-card" href={collectionPath(category)}>
    <Media kind="category" src={category.image} alt="" color={category.color} />
    <span>{category.name} <span aria-hidden="true">↗</span></span>
  </Link>;
}

function PromotionalBanner({ campaign }: { campaign: StoreContent["campaign"] }) {
  return <section className="campaign" aria-labelledby="campaign-title">
    <div className="campaign-copy"><h2 id="campaign-title">{campaign.title}</h2><p>{campaign.copy}</p>
      <a className="btn" href="#combos">Explore gift sets <span aria-hidden="true">↗</span></a>
    </div>
    <Media src={campaign.image} alt="Mukhwas gifting collection" color="var(--green-tint)" />
  </section>;
}

export function Homepage({ content, preview }: { content: StoreContent; preview: boolean }) {
  const { brand, hero, categories, products, reviews, social, campaign } = content;
  const combos = products.filter(product => product.category === "combos");
  const singles = products.filter(product => product.category !== "combos");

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

      {categories.length > 0 && <section className="section wrap" aria-labelledby="categories-title">
        <h2 id="categories-title">Shop by category</h2>
        <div className="category-grid">{categories.map(category => <CategoryCard key={category.id} category={category} />)}</div>
      </section>}

      {singles.length > 0 && <section className="section wrap" id="best-sellers" aria-labelledby="best-title">
        <h2 id="best-title">Bestselling mukhwas</h2><ProductGrid products={singles} />
      </section>}

      <section className="section collection-section" id="collections">
        <div className="wrap"><h2>Featured collections</h2>
          <div className="collections">{categories.map(category => <article key={category.id} id={`collection-${category.id}`} style={{ backgroundColor: category.color }}>
              <h3>{category.name}</h3>
              <Link className="text-link" href={collectionPath(category)}>Explore collection <span aria-hidden="true">↗</span></Link>
            </article>)}</div>
        </div>
      </section>

      {combos.length > 0 && <section className="section wrap" id="combos">
        <h2>Combos worth sharing</h2><ProductCarousel products={combos} label="Mukhwas combos" />
      </section>}

      <section className="benefits" id="our-story" aria-labelledby="story-title">
        <div className="wrap"><h2 id="story-title">Made for the after-meal moment</h2>
          <ul><li>Traditional flavour pairings</li><li>Pack sizes for every table</li><li>Easy-to-share tasting sets</li></ul>
        </div>
      </section>

      <div className="section wrap"><PromotionalBanner campaign={campaign} /></div>

      {(reviews.length > 0 || preview) && <section className="section wrap"><h2>From our customers</h2>
        {reviews.length ? <div className="review-grid">{reviews.map(({ quote, author }) => <blockquote key={`${author}-${quote}`}><p>{quote}</p><footer>{author}</footer></blockquote>)}</div>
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
