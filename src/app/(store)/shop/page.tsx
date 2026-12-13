import { CatalogPage } from "@/components/products/catalog-page";
import { pageMetadata } from "@/lib/utils/seo";
import { catalogListing, type Query } from "@/services/catalog-list";
import { getStore } from "@/services/store";

const path = "/shop/";
const description = "Browse mukhwas, roasted seed blends, sweet and tangy bites, and tasting sets.";

async function load(query: Promise<Query>) {
  const { content, preview } = await getStore();
  return { content, preview, listing: catalogListing(content.products, await query, path) };
}

export async function generateMetadata({ searchParams }: { searchParams: Promise<Query> }) {
  const { content, preview, listing } = await load(searchParams);
  return pageMetadata({ title: `Shop Mukhwas${listing.page > 1 ? ` – Page ${listing.page}` : ""}`, description,
    path: listing.canonical, brand: content.brand, index: !preview && listing.index });
}

export default async function Shop({ searchParams }: { searchParams: Promise<Query> }) {
  const { content, listing } = await load(searchParams);
  return <CatalogPage title="Shop Mukhwas" path={path} introduction={description} collections={content.categories} listing={listing} />;
}
