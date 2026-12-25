"use client";

import { useState } from "react";
import Link from "next/link";
import { productPath } from "@/lib/utils/routes";
import { useAddToCart } from "@/hooks/use-cart";
import { money } from "@/lib/utils/money";
import type { Product } from "@/types/catalog";

function BestsellerCard({ product, backdrop }: { product: Product; backdrop: string }) {
  const [selected, select] = useState(product.variants.find(v => v.available)?.id ?? product.variants[0]?.id);
  const variant = product.variants.find(v => v.id === selected);
  const add = useAddToCart();
  const discount = variant && variant.mrp > variant.price ? Math.round((1 - variant.price / variant.mrp) * 100) : 0;

  return <article className="best-card">
    <div className="best-card-image">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="best-backdrop" src={backdrop} alt="" loading="lazy" />
      <Link href={productPath(product)} className="best-bottle">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.photos?.[0]?.src ?? ""} alt={product.name} loading="lazy" />
      </Link>
    </div>
    <div className="best-card-info">
      <h3><Link href={productPath(product)}>{product.name}</Link></h3>
      {product.taste && <p className="best-taste">{product.taste}</p>}
      {product.description && <p className="best-desc">{product.description.slice(0, 80)}{product.description.length > 80 ? "..." : ""}</p>}
      {variant && <div className="best-pricing">
        <strong>{money(variant.price)}</strong>
        {variant.mrp > variant.price && <span className="best-mrp">MRP {money(variant.mrp)} · Save {discount}%</span>}
      </div>}
      {variant && <div className="best-sizes">
        {product.variants.map(v => (
          <button key={v.id} className={`best-size${v.id === selected ? " active" : ""}`}
            onClick={() => select(v.id)} disabled={!v.available}>
            {v.label} {!v.available && "·"}
          </button>
        ))}
      </div>}
      {variant && <button className="btn best-atb" disabled={!variant.available} onClick={() => add(variant.id, 1)}>
        {variant.available ? "+ Add to bag" : "Sold out"}
      </button>}
    </div>
  </article>;
}

export function BestsellerCards({ products, backdrops }: { products: Product[]; backdrops: Record<string, string> }) {
  return <div className="best-grid">
    {products.map(p => <BestsellerCard key={p.id} product={p} backdrop={backdrops[p.id] ?? ""} />)}
  </div>;
}
