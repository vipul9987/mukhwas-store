"use client";

import { useState } from "react";
import Link from "next/link";
import { productPath } from "@/lib/utils/routes";
import { useAddToCart } from "@/hooks/use-cart";
import { money } from "@/lib/utils/money";
import type { Product } from "@/types/catalog";

function BotanicalCard({ product, backdrop, shade }: { product: Product; backdrop: string; shade?: string }) {
  const firstAvailable = product.variants.find(v => v.available)?.id ?? product.variants[0]?.id;
  const [selected, select] = useState(firstAvailable);
  const variant = product.variants.find(v => v.id === selected);
  const add = useAddToCart();
  const discount = variant && variant.mrp > variant.price ? Math.round((1 - variant.price / variant.mrp) * 100) : 0;
  const [added, setAdded] = useState(false);

  function handleAdd() {
    if (!variant?.available) return;
    add(variant.id, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return <article className="bot-card" style={shade ? { '--bot-shade': shade } as React.CSSProperties : undefined}>
    <Link href={productPath(product)} className="bot-card-photo" style={shade ? { backgroundColor: shade } : undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={backdrop} alt={product.name} loading="lazy" />
    </Link>
    <div className="bot-card-info">
      <h3><Link href={productPath(product)}>{product.name}</Link></h3>
      {product.taste && <p className="bot-taste">{product.taste}</p>}
      {product.description && <p className="bot-desc">{product.description.slice(0, 90)}{product.description.length > 90 ? "..." : ""}</p>}
      {variant && <div className="bot-pricing">
        <strong>{money(variant.price)}</strong>
        {discount > 0 && <span className="bot-mrp">MRP {money(variant.mrp)} · Save {discount}%</span>}
      </div>}
      <div className="bot-size-row">
        <select className="bot-select" aria-label={`Size for ${product.name}`} value={selected} onChange={e => select(e.target.value)}>
          {product.variants.map(v => <option key={v.id} value={v.id}>{v.label}{v.available ? "" : " · Sold out"}</option>)}
        </select>
      </div>
      {variant && <button className="btn bot-atb" disabled={!variant.available} onClick={handleAdd}>
        {added ? "Added!" : variant.available ? "+ Add to bag" : "Sold out"}
      </button>}
    </div>
  </article>;
}

export function BestsellerCards({ products, backdrops, shades }: { products: Product[]; backdrops: Record<string, string>; shades?: Record<string, string> }) {
  return <div className="bot-grid">
    {products.map(p => <BotanicalCard key={p.id} product={p} backdrop={backdrops[p.id] ?? p.photos?.[0]?.src ?? ""} shade={shades?.[p.id]} />)}
  </div>;
}
