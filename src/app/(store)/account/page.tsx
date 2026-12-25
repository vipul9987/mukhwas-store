"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AccountPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  if (loading) return <main id="main" className="wrap inner-page"><p>Loading...</p></main>;
  if (!user) { router.replace("/account/login/"); return null; }

  async function handleLogout() {
    const supabase = getSupabaseBrowserClient();
    if (supabase) await supabase.auth.signOut();
    router.push("/");
  }

  return <main id="main" className="wrap inner-page">
    <div className="auth-page">
      <header className="page-heading"><h1>My Account</h1></header>

      <div className="account-section">
        <h2 style={{ fontSize: 18, textTransform: "none" }}>Account details</h2>
        <p>{user.user_metadata?.full_name || "Customer"}</p>
        <p style={{ fontSize: 14, color: "var(--ink)", opacity: 0.7 }}>{user.email}</p>
      </div>

      <div className="account-section">
        <h2 style={{ fontSize: 18, textTransform: "none" }}>Quick links</h2>
        <nav style={{ display: "grid", gap: 8, marginTop: 8 }}>
          <Link className="text-link" href="/account/orders/">Order history</Link>
          <Link className="text-link" href="/shop/">Continue shopping</Link>
        </nav>
      </div>

      <div className="account-section">
        <button className="btn" onClick={handleLogout} style={{ background: "var(--ink)" }}>Log out</button>
      </div>
    </div>
  </main>;
}
