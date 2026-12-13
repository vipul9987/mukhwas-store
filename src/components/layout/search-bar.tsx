"use client";

import Link from "next/link";
import { productPath } from "@/lib/utils/routes";
import { useState } from "react";
import type { Product } from "@/types/catalog";

export function SearchBar({ products, close }: { products: Product[]; close: () => void }) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLocaleLowerCase();
  const results = term
    ? products.filter(product => `${product.name} ${product.category}`.toLocaleLowerCase().includes(term))
    : products.slice(0, 4);
  return <div className="search-body">
    <label htmlFor="product-search">Search the catalog</label>
    <input id="product-search" type="search" placeholder="Try fennel or tamarind" value={query} onChange={e => setQuery(e.target.value)} />
    <p role="status">{term ? `${results.length} ${results.length === 1 ? "match" : "matches"}` : "Popular products"}</p>
    <ul>{results.map(product => <li key={product.id}><Link href={productPath(product)} onClick={close}>{product.name} <span aria-hidden="true">↗</span></Link></li>)}</ul>
  </div>;
}
