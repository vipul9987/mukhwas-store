import Link from "next/link";
import type { EditorialBlock } from "@/types/catalog";

export function EditorialContent({ sections }: { sections: EditorialBlock[] }) {
  return <div className="editorial">{sections.map(({ heading, text, links }, index) =>
    <section key={index}>
      {heading && <h2>{heading}</h2>}
      {text.split(/\r?\n\s*\r?\n/).map((paragraph, i) => <p key={i}>{paragraph}</p>)}
      {links?.some(link => /^\/(?![\/\\])/.test(link.href)) && <ul>{links.filter(link => /^\/(?![\/\\])/.test(link.href)).map(link =>
        <li key={link.href}><Link className="text-link" href={link.href}>{link.label}</Link></li>
      )}</ul>}
    </section>
  )}</div>;
}
