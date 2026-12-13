import { notFound, permanentRedirect } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/page-frame";
import { ProductGrid } from "@/components/products/product-lists";
import { ProductPurchase } from "@/components/products/product-purchase";
import { JsonLd } from "@/components/ui/json-ld";
import { Media } from "@/components/ui/media";
import { productPath, slugOf } from "@/lib/utils/routes";
import { absolute, pageMetadata } from "@/lib/utils/seo";
import { getStore } from "@/services/store";

type Props = { params: Promise<{ slug: string }> };

async function load({ params }: Props) {
  const { slug } = await params;
  const { content, preview } = await getStore();
  const product = content.products.find(item => slugOf(item) === slug) ?? content.products.find(item => item.id === slug);
  if (!product) notFound();
  const path = productPath(product);
  if (slug !== slugOf(product)) permanentRedirect(path);
  const photos = product.photos?.length ? product.photos : product.image ? [{ src: product.image, alt: product.name }] : [];
  return { content, preview, product, photos, path };
}

export async function generateMetadata(props: Props) {
  const { content, preview, product, photos, path } = await load(props);
  return pageMetadata({
    title: product.seo?.title ?? product.name,
    description: product.seo?.description ?? product.description ?? `View prices and available pack sizes for ${product.name} from ${content.brand}.`,
    path, brand: content.brand, index: !preview, image: photos[0]
  });
}

export default async function ProductPage(props: Props) {
  const { content, preview, product, photos, path } = await load(props);
  const related = content.products.filter(item => item.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category)).slice(0, 4);
  return <main id="main" className="wrap inner-page">
    <Breadcrumbs items={[{ label: "Shop", path: "/shop/" }, { label: product.name, path }]} />
    <div className="product-detail">
      <div className="product-gallery">
        <Media src={photos[0]?.src} alt={photos[0]?.alt ?? ""} color={product.color} />
        {photos.length > 1 && <ul aria-label="More product photographs">{photos.slice(1).map(photo =>
          <li key={photo.src}><a href={photo.src}><Media src={photo.src} alt={photo.alt} color={product.color} /></a></li>
        )}</ul>}
      </div>
      <div className="product-description">
        <h1>{product.name}</h1>
        {product.description && <p>{product.description}</p>}
        <ProductPurchase product={product} />
        {!!product.ingredients?.length && <section className="editorial"><h2>Ingredients</h2><ul>{product.ingredients.map(ingredient => <li key={ingredient}>{ingredient}</li>)}</ul></section>}
      </div>
    </div>
    {!!related.length && <section className="section related"><h2>You may also like</h2><ProductGrid products={related} /></section>}
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "Product", name: product.name, url: absolute(path),
      description: product.description, sku: product.id,
      brand: { "@type": "Brand", name: content.brand },
      image: photos.length ? photos.map(photo => absolute(photo.src)) : undefined,
      aggregateRating: !preview && product.rating ? { "@type": "AggregateRating", ratingValue: product.rating.value, reviewCount: product.rating.count } : undefined,
      offers: preview ? undefined : product.variants.map(variant => ({
        "@type": "Offer", name: variant.label, sku: variant.id, priceCurrency: "INR",
        price: (variant.price / 100).toFixed(2), url: absolute(path),
        availability: `https://schema.org/${variant.available ? "InStock" : "OutOfStock"}`
      }))
    }} />
  </main>;
}
