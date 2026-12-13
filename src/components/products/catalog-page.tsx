import Link from "next/link";
import { PageFrame } from "@/components/layout/page-frame";
import { collectionPath } from "@/lib/utils/routes";
import { catalogListing, sortOptions } from "@/services/catalog-list";
import type { Category } from "@/types/catalog";
import { ProductGrid } from "./product-lists";

export function CatalogPage({ title, path, introduction, description, collections, listing }: {
  title: string; path: string; introduction: string; description?: string;
  collections?: Category[]; listing: ReturnType<typeof catalogListing>;
}) {
  return <PageFrame title={title} items={collections ? [{ label: title, path }] : [{ label: "Shop", path: "/shop/" }, { label: title, path }]}
    introduction={introduction}>
    {collections && <nav className="catalog-collections" aria-label="Product collections">{collections.map(collection =>
      <Link key={collection.id} href={collectionPath(collection)}>{collection.name}</Link>)}</nav>}
    <form action={path} className="catalog-filters">
      {collections && <label>Collection<select aria-label="Collection" name="collection" defaultValue={listing.category}>
        <option value="">All collections</option>{collections.map(collection => <option key={collection.id} value={collection.id}>{collection.name}</option>)}
      </select></label>}
      <label>Availability<select aria-label="Availability" name="stock" defaultValue={listing.inStock ? "in" : ""}><option value="">All products</option><option value="in">In stock</option></select></label>
      <label>Sort by<select aria-label="Sort by" name="sort" defaultValue={listing.sort}>{sortOptions.map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label>
      <button className="btn">Apply</button><Link href={path} className="text-link">Reset</Link>
    </form>
    <h2 className="catalog-results">{listing.total} {listing.total === 1 ? "product" : "products"}</h2>
    {listing.items.length ? <ProductGrid products={listing.items} /> : <p>No products match these filters.</p>}
    {listing.pages > 1 && <nav className="pagination" aria-label="Product pages">
      {listing.page > 1 && <Link href={listing.pagePath(listing.page - 1)}>Previous</Link>}
      <span>Page {listing.page} of {listing.pages}</span>
      {listing.page < listing.pages && <Link href={listing.pagePath(listing.page + 1)}>Next</Link>}
    </nav>}
    {description && <section className="editorial"><h2>About this collection</h2><p>{description}</p></section>}
  </PageFrame>;
}
