"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { money } from "@/lib/utils/money";

type Order = { id: string; order_number: string; status: string; total: number; payment_method: string; created_at: string };

export default function OrdersPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) { router.replace("/account/login/"); return; }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) { setLoading(false); return; }

    supabase.from("orders").select("id, order_number, status, total, payment_method, created_at")
      .eq("user_id", user.id).order("created_at", { ascending: false })
      .then(({ data }) => { setOrders(data ?? []); setLoading(false); });
  }, [user, authLoading, router]);

  if (authLoading || loading) return <main id="main" className="wrap inner-page"><p>Loading orders...</p></main>;

  return <main id="main" className="wrap inner-page">
    <div className="auth-page" style={{ maxWidth: 640 }}>
      <header className="page-heading"><h1>Order History</h1></header>
      <Link className="text-link" href="/account/" style={{ display: "inline-block", marginBottom: 16 }}>← Back to account</Link>

      {!orders.length
        ? <div style={{ textAlign: "center", paddingBlock: 32 }}>
            <p>You haven&apos;t placed any orders yet.</p>
            <Link className="btn" href="/shop/" style={{ marginTop: 16 }}>Shop mukhwas</Link>
          </div>
        : <ul className="order-list">
            {orders.map(order => <li key={order.id} className="order-item">
              <Link href={`/account/orders/${order.id}`} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", textDecoration: "none", color: "inherit" }}>
                <div>
                  <strong>{order.order_number}</strong>
                  <p className="order-meta">
                    {new Date(order.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    {" · "}{order.payment_method === "cod" ? "COD" : "Paid online"}
                  </p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <strong>{money(order.total)}</strong>
                  <p><span className="order-status" data-status={order.status}>{order.status}</span></p>
                </div>
              </Link>
            </li>)}
          </ul>}
    </div>
  </main>;
}
