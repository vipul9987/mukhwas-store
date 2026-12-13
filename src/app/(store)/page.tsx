import { getStore } from "@/services/store";
import { Homepage } from "@/components/home/homepage";
import { pageMetadata } from "@/lib/utils/seo";

export async function generateMetadata() {
  const { content, preview } = await getStore();
  return pageMetadata({ title: "Indian Mukhwas, Tasting Sets & Gifts", description: content.hero.body, path: "/", brand: content.brand, index: !preview,
    image: content.hero.desktopImage ? { src: content.hero.desktopImage, alt: content.hero.title } : undefined });
}

export default async function Page() {
  return <Homepage {...await getStore()} />;
}
