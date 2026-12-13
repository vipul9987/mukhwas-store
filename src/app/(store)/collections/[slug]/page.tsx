import { notFound, permanentRedirect } from "next/navigation";
import { CatalogPage } from "@/components/products/catalog-page";
import { collectionPath, slugOf } from "@/lib/utils/routes";
import { pageMetadata } from "@/lib/utils/seo";
import { catalogListing, type Query } from "@/services/catalog-list";
import { getStore } from "@/services/store";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Query> };

async function load({ params, searchParams }: Props) {
  const { slug } = await params;
  const { content, preview } = await getStore();
  const collection = content.categories.find(item => slugOf(item) === slug) ?? content.categories.find(item => item.id === slug);
  if (!collection) notFound();
  const path = collectionPath(collection);
  if (slugOf(collection) !== slug) permanentRedirect(path);
  const query = await searchParams;
  const listing = catalogListing(content.products.filter(item => item.category === collection.id), { ...query, ...(query.collection === undefined ? {} : { collection: "" }) }, path);
  return { content, preview, collection, listing, path };
}

export async function generateMetadata(props: Props) {
  const { content, preview, collection, listing } = await load(props);
  return pageMetadata({ title: `${collection.seo?.title ?? collection.name}${listing.page > 1 ? ` – Page ${listing.page}` : ""}`,
    description: collection.seo?.description ?? collection.introduction ?? `Explore the ${collection.name} collection from ${content.brand}.`,
    path: listing.canonical, brand: content.brand, index: !preview && listing.index,
    image: collection.image ? { src: collection.image, alt: collection.imageAlt ?? collection.name } : undefined });
}

export default async function Collection(props: Props) {
  const { collection, listing, path } = await load(props);
  return <CatalogPage title={collection.name} path={path} introduction={collection.introduction ?? `Browse our ${collection.name.toLowerCase()} collection.`} description={collection.description} listing={listing} />;
}
