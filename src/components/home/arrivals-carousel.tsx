"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { productPath } from "@/lib/utils/routes";
import { useAddToCart } from "@/hooks/use-cart";
import { money } from "@/lib/utils/money";
import type { Product } from "@/types/catalog";

function ArrivalCard({ product }: { product: Product }) {
  const firstAvailable = product.variants.find(v => v.available)?.id ?? product.variants[0]?.id;
  const [selected, select] = useState(firstAvailable);
  const variant = product.variants.find(v => v.id === selected);
  const add = useAddToCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    if (!variant?.available) return;
    add(variant.id, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return <article className="qs-card">
    <Link href={productPath(product)} className="qs-card-img">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={product.photos?.[0]?.src ?? ""} alt={product.name} loading="lazy" />
    </Link>
    <div className="qs-card-body">
      <h3><Link href={productPath(product)}>{product.name}</Link></h3>
      {product.variants.length > 1
        ? <div className="qs-sizes">
            {product.variants.map(v => (
              <button key={v.id} className={`qs-pill${v.id === selected ? " active" : ""}`}
                disabled={!v.available} onClick={() => select(v.id)}>
                {v.label}
              </button>
            ))}
          </div>
        : variant && <span className="qs-single-size">{variant.label}</span>}
      <div className="qs-purchase">
        {variant && <strong className="qs-price">{money(variant.price)}</strong>}
        {variant && <button className="qs-atb" disabled={!variant.available} onClick={handleAdd}>
          {added ? "Added!" : variant.available ? "Add to bag +" : "Sold out"}
        </button>}
      </div>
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
    <button className="carousel-arrow carousel-arrow--left" aria-label="Scroll left" onClick={() => scroll(-1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button>
    <button className="carousel-arrow carousel-arrow--right" aria-label="Scroll right" onClick={() => scroll(1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg></button>
  </div>;
}
