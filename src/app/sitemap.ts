import type { MetadataRoute } from "next";
import { infoAvailable } from "@/components/layout/info-page";
import { articlePath, collectionPath, infoPages, productPath } from "@/lib/utils/routes";
import { absolute, previewDeployment } from "@/lib/utils/seo";
import { listArticles } from "@/services/articles";
import { getStore } from "@/services/store";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (previewDeployment) return [];
  const [{ content, preview }, articles] = await Promise.all([getStore(), listArticles()]);
  if (preview) return [];
  const paths = [
    "/", "/shop/", ...content.categories.map(collectionPath), ...content.products.map(productPath),
    ...(articles.length ? ["/blog/"] : []),
    ...(Object.keys(infoPages) as (keyof typeof infoPages)[]).filter(slug => infoAvailable(slug, content)).map(slug => `/${slug}/`)
  ];
  return [
    ...[...new Set(paths)].map(path => ({ url: absolute(path) })),
    ...articles.map(article => ({ url: absolute(articlePath(article.slug)), lastModified: article.updated_at ?? article.published_at }))
  ];
}
