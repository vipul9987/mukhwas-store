import Link from "next/link";
import { infoPages } from "@/lib/utils/routes";
import { pageMetadata } from "@/lib/utils/seo";
import { getStore } from "@/services/store";
import { EditorialContent } from "./editorial-content";
import { PageFrame } from "./page-frame";
import { ContactForm } from "@/components/home/contact-form";

type Slug = keyof typeof infoPages;

export async function infoMetadata(slug: Slug) {
  const { content, preview } = await getStore();
  const page = content.pages?.[slug];
  const { title, description } = infoPages[slug];
  return pageMetadata({ title: page?.seo?.title ?? title, description: page?.seo?.description ?? description,
    brand: content.brand, path: `/${slug}/`, index: !preview && infoAvailable(slug, content) });
}

export function infoAvailable(slug: Slug, content: Awaited<ReturnType<typeof getStore>>["content"]) {
  const page = content.pages?.[slug];
  return Boolean(page?.sections.length || page?.introduction || slug === "about-us" || (slug === "contact-us" && content.footer.email));
}

export async function InfoPage({ slug }: { slug: Slug }) {
  const { content } = await getStore();
  const page = content.pages?.[slug];
  const { title, description } = infoPages[slug];
  const email = content.footer.email;
  return <PageFrame title={title} items={[{ label: title, path: `/${slug}/` }]}
    introduction={page?.introduction ?? (slug === "about-us" ? description : undefined)}>
    {page && <EditorialContent sections={page.sections} />}
    {slug === "about-us" && <section className="editorial"><h2>Explore the range</h2>
      <p>{content.hero.body}</p><Link className="btn" href="/shop/">Shop mukhwas</Link>
    </section>}
    {slug === "contact-us" && email && <section className="editorial"><h2>Email us</h2><a className="text-link" href={`mailto:${email}`}>{email}</a></section>}
    {slug === "contact-us" && <section className="editorial"><h2>Send us a message</h2><ContactForm /></section>}
    {!infoAvailable(slug, content) && <div className="editorial">
      <p>{slug === "contact-us" ? "Contact details will be available when the store opens." : "This policy will be available when the store opens."}</p>
      {slug !== "contact-us" && email && <Link className="text-link" href="/contact-us/">Contact us</Link>}
    </div>}
  </PageFrame>;
}
