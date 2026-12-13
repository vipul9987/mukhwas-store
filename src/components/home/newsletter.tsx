"use client";

import { useActionState } from "react";
import { subscribe } from "@/services/subscribe";

export function Newsletter() {
  const [status, action, pending] = useActionState(subscribe, "");
  return <form action={action} className="newsletter-form">
    <label className="sr-only" htmlFor="newsletter-email">Email address</label>
    <input type="email" id="newsletter-email" name="email" placeholder="Your email address" maxLength={254} required />
    <button className="btn" disabled={pending}>{pending ? "Joining…" : "Subscribe"}</button>
    <p role="status">{status}</p>
  </form>;
}
