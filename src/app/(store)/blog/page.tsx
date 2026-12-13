import Link from "next/link";
import { PageFrame } from "@/components/layout/page-frame";
import { Media } from "@/components/ui/media";
import { articlePath } from "@/lib/utils/routes";
import { pageMetadata } from "@/lib/utils/seo";
import { listArticles } from "@/services/articles";
import { getStore } from "@/services/store";

const description = "Read the latest articles from our mukhwas journal.";

export async function generateMetadata() {
  const [{ content, preview }, articles] = await Promise.all([getStore(), listArticles()]);
  return pageMetadata({ title: "Mukhwas Blog", description, path: "/blog/", brand: content.brand, index: !preview && articles.length > 0 });
}

export default async function Blog() {
  const articles = await listArticles();
  return <PageFrame title="Mukhwas Blog" items={[{ label: "Blog", path: "/blog/" }]}>
    {articles.length ? <div className="blog-grid">{articles.map(article => <article key={article.slug}>
      <Media src={article.image.src} alt={article.image.alt} />
      <div className="blog-card-body"><h2><Link href={articlePath(article.slug)}>{article.title}</Link></h2><p>{article.summary}</p></div>
    </article>)}</div> : <p className="editorial">No articles have been published yet.</p>}
  </PageFrame>;
}
