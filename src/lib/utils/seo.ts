import type { Metadata } from "next";
import type { Photo } from "@/types/catalog";

export const siteOrigin = new URL(process.env.SITE_URL ?? "https://mukhwas-store.vercel.app").origin;
export const absolute = (path: string) => new URL(path, siteOrigin).href;
export const previewDeployment = process.env.VERCEL_ENV === "preview";

export function pageMetadata({ title, description, path, brand, index = true, image, article = false }: {
  title: string; description: string; path: string; brand: string; index?: boolean; image?: Photo; article?: boolean;
}): Metadata {
  const fullTitle = `${title} | ${brand}`;
  return {
    title: fullTitle, description,
    alternates: { canonical: absolute(path) },
    robots: { index: index && !previewDeployment, follow: true },
    openGraph: {
      title: fullTitle, description, url: absolute(path), siteName: brand, locale: "en_IN",
      type: article ? "article" : "website",
      images: image ? [{ url: absolute(image.src), alt: image.alt }] : undefined
    }
  };
}
