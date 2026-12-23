"use server";

import { publicStoreClient } from "@/lib/supabase/server";

export async function submitContactForm(_previous: string, form: FormData) {
  const name = String(form.get("name") ?? "").trim();
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const subject = String(form.get("subject") ?? "").trim();
  const message = String(form.get("message") ?? "").trim();

  if (name.length < 2) return "Enter your name.";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email address.";
  if (!subject) return "Select a subject.";
  if (message.length < 10) return "Message must be at least 10 characters.";

  const client = publicStoreClient();
  if (!client) return "Contact form is disabled in this preview.";

  const { error } = await client.from("contact_messages").insert({ name, email, subject, message });
  if (error) return "Couldn't send your message. Please try again.";
  return "Thank you! We'll get back to you within 24 hours.";
}
