"use client";

import Link from "next/link";
import type { Product, Variant } from "@/types/catalog";
import { money } from "@/lib/utils/money";

type Line = { product: Product; variant: Variant; quantity: number };

export function QuantitySelector({ name, value, onChange, minimum = 0 }: { name: string; value: number; onChange: (quantity: number) => void; minimum?: number }) {
  return <div className="qty" role="group" aria-label={`Quantity for ${name}`}>
    <button aria-label={`Decrease ${name} quantity`} disabled={value <= minimum} onClick={() => onChange(value - 1)}>−</button>
    <output>{value}</output>
    <button aria-label={`Increase ${name} quantity`} disabled={value >= 99} onClick={() => onChange(value + 1)}>+</button>
  </div>;
}

export function CartDrawer({ lines, update, close }: { lines: Line[]; update: (id: string, quantity: number) => void; close: () => void }) {
  if (!lines.length) return <div className="empty"><p>Your bag is empty.</p><button className="btn" onClick={close}>Continue browsing</button></div>;
  const total = lines.reduce((sum, line) => sum + line.variant.price * line.quantity, 0);
  return <>
    <ul className="cart-lines">{lines.map(({ product, variant, quantity }) => <li key={variant.id}>
      <div><strong>{product.name}</strong><p>{variant.label}</p>
        <QuantitySelector name={`${product.name} ${variant.label}`} value={quantity} onChange={n => update(variant.id, n)} />
      </div>
      <div><strong>{money(variant.price * quantity)}</strong><button className="text-link remove" onClick={() => update(variant.id, 0)} aria-label={`Remove ${product.name} ${variant.label}`}>Remove</button></div>
    </li>)}</ul>
    <div className="drawer-total"><strong>Subtotal</strong><strong>{money(total)}</strong></div>
    <Link href="/checkout/" className="btn checkout-btn" onClick={close}>Proceed to checkout</Link>
  </>;
}
