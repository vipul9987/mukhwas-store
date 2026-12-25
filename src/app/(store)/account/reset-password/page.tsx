"use client";

import { useState } from "react";
import Link from "next/link";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const supabase = getSupabaseBrowserClient();
    if (!supabase) { setError("Authentication is not available in preview mode."); return; }

    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + "/account/update-password/",
    });
    setLoading(false);
    if (error) { setError(error.message); return; }
    setSent(true);
  }

  return <main id="main" className="wrap inner-page">
    <div className="auth-page">
      <header className="page-heading"><h1>Reset password</h1></header>
      {sent
        ? <>
            <p>Check your email for a password reset link.</p>
            <p style={{ textAlign: "center", marginTop: 16 }}>
              <Link className="text-link" href="/account/login/">Back to login</Link>
            </p>
          </>
        : <>
            {error && <p className="auth-error" role="alert">{error}</p>}
            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="auth-field">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
              </div>
              <button className="btn" type="submit" disabled={loading}>
                {loading ? "Please wait..." : "Send reset link"}
              </button>
            </form>
            <p style={{ textAlign: "center", marginTop: 16 }}>
              <Link className="text-link" href="/account/login/">Back to login</Link>
            </p>
          </>}
    </div>
  </main>;
}
