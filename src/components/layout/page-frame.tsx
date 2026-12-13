import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/ui/json-ld";
import { absolute } from "@/lib/utils/seo";

export type Crumb = { label: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const crumbs = [{ label: "Home", path: "/" }, ...items];
  return <>
    <nav className="breadcrumbs" aria-label="Breadcrumb"><ol>{crumbs.map(({ label, path }, i) =>
      <li key={path}>{i === crumbs.length - 1 ? <span aria-current="page">{label}</span> : <Link href={path}>{label}</Link>}</li>
    )}</ol></nav>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(({ label, path }, i) => ({
      "@type": "ListItem", position: i + 1, name: label, item: absolute(path)
    })) }} />
  </>;
}

export function PageFrame({ title, items, introduction, children }: { title: string; items: Crumb[]; introduction?: string; children: ReactNode }) {
  return <main id="main" className="wrap inner-page">
    <Breadcrumbs items={items} />
    <header className="page-heading"><h1>{title}</h1>{introduction && <p>{introduction}</p>}</header>
    {children}
  </main>;
}
