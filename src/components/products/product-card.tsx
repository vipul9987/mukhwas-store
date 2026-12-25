"use client";

import Link from "next/link";
import { productPath } from "@/lib/utils/routes";
import { useState } from "react";
import { Media } from "@/components/ui/media";
import { useAddToCart } from "@/hooks/use-cart";
import { money } from "@/lib/utils/money";
import type { Product, Variant } from "@/types/catalog";

export function DiscountBadge({ price, mrp }: { price: number; mrp: number }) {
  const discount = mrp > price ? Math.round((1 - price / mrp) * 100) : 0;
  return discount > 0 ? <span className="discount">Save {discount}%</span> : null;
}

export function PriceDisplay({ price, mrp }: { price: number; mrp: number }) {
  return <div className="prices"><strong>{money(price)}</strong>
    {mrp > price && <s>MRP {money(mrp)}</s>}
    <DiscountBadge price={price} mrp={mrp} />
  </div>;
}

export function RatingDisplay({ value, count }: NonNullable<Product["rating"]>) {
  return <span className="rating"><span aria-hidden="true">★</span> {value.toFixed(1)} ({count} reviews)</span>;
}

export function AddToCartButton({ variant, quantity = 1 }: { variant: Variant; quantity?: number }) {
  const add = useAddToCart();
  return <button className="btn" disabled={!variant.available} onClick={() => add(variant.id, quantity)}>
    {variant.available ? "+ Add to bag" : "Sold out"}
  </button>;
}

export function ProductCard({ product }: { product: Product }) {
  const [selected, select] = useState(product.variants.find(v => v.available)?.id ?? product.variants[0]?.id);
  const variant = product.variants.find(v => v.id === selected);

  return <article className="product" id={`product-${product.id}`}>
    <Link href={productPath(product)} tabIndex={-1} aria-hidden="true"><Media src={product.photos?.[0]?.src ?? product.image} alt={product.photos?.[0]?.alt ?? product.name} color={product.color} /></Link>
    <div className="product-body">
      <h3><Link href={productPath(product)}>{product.name}</Link></h3>
      {product.taste && <p className="product-taste">{product.taste}</p>}
      {variant && <><PriceDisplay {...variant} />{product.variants.length > 1 && <span className="price-size">for {variant.label}</span>}</>}
      {product.rating && <RatingDisplay {...product.rating} />}
      {variant && <div className="variant">
        {product.variants.length > 1
          ? <select aria-label={`Pack size for ${product.name}`} value={variant.id} onChange={e => select(e.target.value)}>
            {product.variants.map(v => <option key={v.id} value={v.id}>{v.label}{v.available ? "" : " · Sold out"}</option>)}
          </select>
          : <span>{variant.label}</span>}
      </div>}
      {variant ? <AddToCartButton variant={variant} /> : <Link className="btn mt-auto" href={productPath(product)}>View product</Link>}
    </div>
  </article>;
}
