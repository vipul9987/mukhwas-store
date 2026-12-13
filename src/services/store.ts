import { cache } from "react";
import { publicStoreClient } from "@/lib/supabase/server";
import type { StoreContent } from "@/types/catalog";
import preview from "./preview-content.json";

export const getStore = cache(async function getStore() {
  const client = publicStoreClient();
  if (!client) return { content: preview as StoreContent, preview: true };
  const { data, error } = await client.from("storefront_home").select("content").eq("id", "home").single();
  if (error) throw new Error("Unable to load the published storefront", { cause: error });
  return { content: data.content as StoreContent, preview: false };
});
