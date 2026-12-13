import type { Product } from "@/types/catalog";
import { ProductCard } from "./product-card";

export function ProductGrid({ products }: { products: Product[] }) {
  return <div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product} />)}</div>;
}

export function ProductCarousel({ products, label }: { products: Product[]; label: string }) {
  return <div className="product-rail" role="region" aria-label={label} tabIndex={0}>
    {products.map(product => <ProductCard key={product.id} product={product} />)}
  </div>;
}
