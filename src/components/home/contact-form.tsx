"use client";

import { useActionState } from "react";
import { submitContactForm } from "@/services/contact";

export function ContactForm() {
  const [message, action, pending] = useActionState(submitContactForm, "");
  return <form className="contact-form" action={action}>
    <div className="auth-field">
      <label htmlFor="contact-name">Name</label>
      <input id="contact-name" name="name" required minLength={2} />
    </div>
    <div className="auth-field">
      <label htmlFor="contact-email">Email</label>
      <input id="contact-email" name="email" type="email" required />
    </div>
    <div className="auth-field">
      <label htmlFor="contact-subject">Subject</label>
      <select id="contact-subject" name="subject" required>
        <option value="">Select a topic</option>
        <option value="order">Order enquiry</option>
        <option value="product">Product question</option>
        <option value="wholesale">Wholesale & gifting</option>
        <option value="feedback">Feedback</option>
        <option value="other">Other</option>
      </select>
    </div>
    <div className="auth-field">
      <label htmlFor="contact-message">Message</label>
      <textarea id="contact-message" name="message" rows={5} required minLength={10} />
    </div>
    <button className="btn" type="submit" disabled={pending}>{pending ? "Sending..." : "Send message"}</button>
    {message && <p className={message.startsWith("Thank") ? "contact-success" : "auth-error"} role="status">{message}</p>}
  </form>;
}
