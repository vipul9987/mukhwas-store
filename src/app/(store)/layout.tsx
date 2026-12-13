import type { ReactNode } from "react";
import { getStore } from "@/services/store";
import { StoreShell } from "@/components/layout/store-shell";
import { SiteFooter } from "@/components/layout/site-footer";
import { JsonLd } from "@/components/ui/json-ld";
import { absolute } from "@/lib/utils/seo";

export const revalidate = 300;

export default async function Layout({ children }: { children: ReactNode }) {
  const { content, preview } = await getStore();
  return <StoreShell brand={content.brand} announcement={content.announcement} products={content.products}>
    {!preview && <JsonLd data={{
      "@context": "https://schema.org", "@type": "Organization", "@id": absolute("/#organization"),
      name: content.brand, url: absolute("/"), logo: content.logo ? absolute(content.logo) : undefined,
      email: content.footer.email, sameAs: content.social.href ? [content.social.href] : undefined
    }} />}
    {children}
    <SiteFooter content={content} preview={preview} />
  </StoreShell>;
}
