import { notFound } from "next/navigation";
import { EditorialContent } from "@/components/layout/editorial-content";
import { PageFrame } from "@/components/layout/page-frame";
import { JsonLd } from "@/components/ui/json-ld";
import { Media } from "@/components/ui/media";
import { articlePath } from "@/lib/utils/routes";
import { absolute, pageMetadata } from "@/lib/utils/seo";
import { findArticle } from "@/services/articles";
import { getStore } from "@/services/store";

type Props = { params: Promise<{ slug: string }> };

async function load({ params }: Props) {
  const { slug } = await params;
  const article = await findArticle(slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata(props: Props) {
  const [article, { content }] = await Promise.all([load(props), getStore()]);
  return pageMetadata({ ...article.seo, path: articlePath(article.slug), brand: content.brand, image: article.image, article: true });
}

export default async function ArticlePage(props: Props) {
  const [article, { content }] = await Promise.all([load(props), getStore()]);
  const path = articlePath(article.slug);
  return <PageFrame title={article.title} items={[{ label: "Blog", path: "/blog/" }, { label: article.title, path }]} introduction={article.summary}>
    <article className="article-body">
      <p className="article-date"><time dateTime={article.published_at}>{new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" }).format(new Date(article.published_at))}</time></p>
      <Media src={article.image.src} alt={article.image.alt} />
      <EditorialContent sections={article.sections} />
    </article>
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "BlogPosting", headline: article.title,
      description: article.summary, url: absolute(path), mainEntityOfPage: absolute(path),
      image: [absolute(article.image.src)], datePublished: article.published_at, dateModified: article.updated_at,
      author: { "@type": "Organization", name: content.brand, url: absolute("/") },
      publisher: { "@id": absolute("/#organization") }
    }} />
  </PageFrame>;
}
