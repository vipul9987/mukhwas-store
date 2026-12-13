"use server";

import { publicStoreClient } from "@/lib/supabase/server";

export async function subscribe(_previous: string, form: FormData) {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email address.";
  const client = publicStoreClient();
  if (!client) return "Newsletter signup is disabled in this preview.";
  const { error } = await client.from("newsletter_subscribers").insert({ email });
  if (error && error.code !== "23505") return "Couldn’t subscribe. Please try again.";
  return "You’re on the list.";
}
