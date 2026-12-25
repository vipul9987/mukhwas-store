"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { productPath } from "@/lib/utils/routes";
import { useAddToCart } from "@/hooks/use-cart";
import { money } from "@/lib/utils/money";
import type { Product } from "@/types/catalog";

function ArrivalCard({ product }: { product: Product }) {
  const [selected, select] = useState(product.variants.find(v => v.available)?.id ?? product.variants[0]?.id);
  const variant = product.variants.find(v => v.id === selected);
  const add = useAddToCart();

  return <article className="arrival-card">
    <Link href={productPath(product)} className="arrival-card-img" style={{ backgroundColor: product.color }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={product.photos?.[0]?.src ?? ""} alt={product.name} loading="lazy" />
    </Link>
    <div className="arrival-card-body">
      <h3><Link href={productPath(product)}>{product.name}</Link></h3>
      {variant && <div className="arrival-card-price">
        <strong>{money(variant.price)}</strong>
        {variant.mrp > variant.price && <s>{money(variant.mrp)}</s>}
        <span className="arrival-card-size">
          {product.variants.length > 1
            ? <select aria-label={`Size for ${product.name}`} value={selected} onChange={e => select(e.target.value)}>
                {product.variants.map(v => <option key={v.id} value={v.id}>{v.label}{v.available ? "" : " · Sold out"}</option>)}
              </select>
            : variant.label}
        </span>
      </div>}
      {variant && <button className="btn arrival-btn" disabled={!variant.available} onClick={() => add(variant.id, 1)}>
        {variant.available ? "+ Add to bag" : "Sold out"}
      </button>}
    </div>
  </article>;
}

export function ArrivalsCarousel({ products }: { products: Product[] }) {
  const rail = useRef<HTMLDivElement>(null);

  function scroll(dir: number) {
    if (!rail.current) return;
    const card = rail.current.firstElementChild as HTMLElement | null;
    if (!card) return;
    rail.current.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  }

  return <div className="arrivals-wrap">
    <div className="arrivals-rail" ref={rail}>
      {products.map(p => <ArrivalCard key={p.id} product={p} />)}
    </div>
    <button className="carousel-arrow carousel-arrow--left" aria-label="Scroll left" onClick={() => scroll(-1)}>‹</button>
    <button className="carousel-arrow carousel-arrow--right" aria-label="Scroll right" onClick={() => scroll(1)}>›</button>
  </div>;
}
