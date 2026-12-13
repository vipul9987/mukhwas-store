"use client";

import { useState } from "react";
import type { Product } from "@/types/catalog";
import { QuantitySelector } from "@/components/cart/cart-drawer";
import { AddToCartButton, PriceDisplay, RatingDisplay } from "./product-card";

export function ProductPurchase({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(product.variants.find(variant => variant.available)?.id ?? product.variants[0]?.id);
  const [quantity, setQuantity] = useState(1);
  const variant = product.variants.find(item => item.id === variantId);
  if (!variant) return <p>This product is currently unavailable.</p>;

  return <div className="product-purchase">
    <PriceDisplay {...variant} />
    {product.rating && <RatingDisplay {...product.rating} />}
    <fieldset className="product-sizes">
      <legend>Pack size</legend>
      {product.variants.map(item => <label key={item.id}>
        <input type="radio" name="pack-size" value={item.id} checked={item.id === variantId}
          onChange={() => { setVariantId(item.id); setQuantity(1); }} />
        <span>{item.label}{item.available ? "" : " · Sold out"}</span>
      </label>)}
    </fieldset>
    <div className="purchase-actions">
      <QuantitySelector name={product.name} value={quantity} onChange={setQuantity} minimum={1} />
      <AddToCartButton variant={variant} quantity={quantity} />
    </div>
  </div>;
}
