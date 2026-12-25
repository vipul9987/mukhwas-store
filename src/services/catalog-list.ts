import { notFound } from "next/navigation";
import type { Product } from "@/types/catalog";

export type Query = Record<string, string | string[] | undefined>;
const PAGE_SIZE = 24;
export const sortOptions = [["featured", "Featured"], ["price-asc", "Price: low to high"], ["price-desc", "Price: high to low"], ["name", "Name: A to Z"]] as const;

function price(product: Product) {
  const variants = product.variants.filter(variant => variant.available);
  return Math.min(...(variants.length ? variants : product.variants).map(variant => variant.price));
}

export function catalogListing(products: Product[], query: Query, path: string) {
  const page = typeof query.page === "string" && /^[1-9]\d*$/.test(query.page) ? Number(query.page) : 1;
  const sort = sortOptions.find(([key]) => key === query.sort)?.[0] ?? "featured";
  const inStock = query.stock === "in";
  const category = typeof query.collection === "string" ? query.collection : "";
  const filtered = products.filter(product => (!category || product.category === category) &&
    (!inStock || product.variants.some(variant => variant.available)));
  if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "price-asc" || sort === "price-desc") {
    filtered.sort((a, b) => {
      const aPrice = price(a);
      const bPrice = price(b);
      if (aPrice === bPrice) return 0;
      if (!Number.isFinite(aPrice)) return 1;
      if (!Number.isFinite(bPrice)) return -1;
      return sort === "price-asc" ? aPrice - bPrice : bPrice - aPrice;
    });
  }

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  if (!Number.isSafeInteger(page) || page > pages) notFound();

  const canonicalPage = (n: number) => n === 1 ? path : `${path}?page=${n}`;
  const cleanQuery = Object.keys(query).every(key => key === "page") &&
    (query.page === undefined || page > 1 && query.page === String(page));
  function pagePath(n: number) {
    const params = new URLSearchParams();
    if (category) params.set("collection", category);
    if (inStock) params.set("stock", "in");
    if (sort !== "featured") params.set("sort", sort);
    if (n > 1) params.set("page", String(n));
    return params.size ? `${path}?${params}` : path;
  }

  return {
    items: filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), total: filtered.length,
    page, pages, sort, inStock, category, pagePath,
    canonical: canonicalPage(cleanQuery ? page : 1), index: cleanQuery
  };
}
