"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { useAuth } from "@/hooks/use-auth";

export default function LoginPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) { router.replace("/account/"); return null; }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const supabase = getSupabaseBrowserClient();
    if (!supabase) { setError("Authentication is not available in preview mode."); return; }

    setLoading(true);
    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } });
      if (error) { setError(error.message); setLoading(false); return; }
      router.push("/account/");
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) { setError(error.message); setLoading(false); return; }
      router.push("/account/");
    }
  }

  return <main id="main" className="wrap inner-page">
    <div className="auth-page">
      <header className="page-heading"><h1>{mode === "login" ? "Log in" : "Create account"}</h1></header>
      {error && <p className="auth-error" role="alert">{error}</p>}
      <form className="auth-form" onSubmit={handleSubmit}>
        {mode === "signup" && <div className="auth-field">
          <label htmlFor="name">Full name</label>
          <input id="name" type="text" value={name} onChange={e => setName(e.target.value)} required />
        </div>}
        <div className="auth-field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        </div>
        <div className="auth-field">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} />
        </div>
        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Please wait..." : mode === "login" ? "Log in" : "Create account"}
        </button>
        {mode === "login" && <p style={{ textAlign: "right", marginTop: 4 }}>
          <Link className="text-link" href="/account/reset-password/" style={{ fontSize: 14 }}>Forgot your password?</Link>
        </p>}
      </form>
      <div className="auth-toggle">
        {mode === "login"
          ? <p>Don&apos;t have an account? <button onClick={() => { setMode("signup"); setError(""); }}>Sign up</button></p>
          : <p>Already have an account? <button onClick={() => { setMode("login"); setError(""); }}>Log in</button></p>}
      </div>
      <p style={{ textAlign: "center", marginTop: 16 }}>
        <Link className="text-link" href="/shop/">Continue as guest</Link>
      </p>
    </div>
  </main>;
}
