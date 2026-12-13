import { cache } from "react";
import { publicStoreClient } from "@/lib/supabase/server";
import type { Article } from "@/types/catalog";

export const listArticles = cache(async () => {
  const client = publicStoreClient();
  if (!client) return [];
  const { data, error } = await client.from("storefront_articles")
    .select("slug,title,summary,seo,image,published_at,updated_at")
    .order("published_at", { ascending: false }).order("slug");
  if (error) throw error;
  return data as Omit<Article, "sections">[];
});

export const findArticle = cache(async (slug: string) => {
  const client = publicStoreClient();
  if (!client) return null;
  const { data, error } = await client.from("storefront_articles").select("*").eq("slug", slug).maybeSingle();
  if (error) throw error;
  return data as Article | null;
});
