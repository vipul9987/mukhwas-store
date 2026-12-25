"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import { money } from "@/lib/utils/money";

type OrderItem = {
  id: string;
  product_name: string;
  variant_name: string | null;
  quantity: number;
  price: number;
};

type Order = {
  id: string;
  order_number: string;
  status: string;
  payment_status: string;
  payment_method: string;
  total: number;
  subtotal: number;
  shipping: number;
  created_at: string;
  shipping_address: {
    name?: string;
    line1?: string;
    line2?: string;
    city?: string;
    state?: string;
    pincode?: string;
    phone?: string;
  } | null;
  items: OrderItem[];
};

export default function OrderDetailPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const { user, loading: authLoading } = useAuth();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading) return;
    if (!user) { router.replace("/account/login/"); return; }

    fetch(`/api/orders/${id}`)
      .then(res => {
        if (!res.ok) throw new Error("Order not found");
        return res.json();
      })
      .then(data => { setOrder(data); setLoading(false); })
      .catch(() => { setError("Order not found."); setLoading(false); });
  }, [id, user, authLoading, router]);

  if (authLoading || loading) return <main id="main" className="wrap inner-page"><p>Loading order...</p></main>;

  if (error || !order) return (
    <main id="main" className="wrap inner-page">
      <div className="auth-page" style={{ maxWidth: 640 }}>
        <p>{error || "Order not found."}</p>
        <Link className="text-link" href="/account/orders/">Back to orders</Link>
      </div>
    </main>
  );

  const addr = order.shipping_address;

  return (
    <main id="main" className="wrap inner-page">
      <div className="auth-page" style={{ maxWidth: 640 }}>
        <Link className="text-link" href="/account/orders/" style={{ display: "inline-block", marginBottom: 16 }}>&larr; Back to orders</Link>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 8 }}>
          <h1 className="page-heading" style={{ marginBottom: 0 }}>{order.order_number}</h1>
          <span className="order-status" data-status={order.status}>{order.status}</span>
        </div>

        <p className="order-meta" style={{ marginTop: 4 }}>
          Placed on {new Date(order.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
          {" · "}{order.payment_method === "cod" ? "Cash on delivery" : "Paid online"}
        </p>

        {/* Items */}
        <h2 style={{ fontSize: 15, fontWeight: 700, marginTop: 32, marginBottom: 12 }}>Items</h2>
        <ul className="order-list">
          {order.items.map(item => (
            <li key={item.id} className="order-item">
              <div>
                <strong>{item.product_name}</strong>
                {item.variant_name && <p className="order-meta">{item.variant_name}</p>}
                <p className="order-meta">Qty: {item.quantity}</p>
              </div>
              <div style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                <strong>{money(item.price * item.quantity)}</strong>
              </div>
            </li>
          ))}
        </ul>

        {/* Totals */}
        <div style={{ marginTop: 24, borderTop: "1px solid var(--line)", paddingTop: 16, display: "flex", flexDirection: "column", gap: 6, fontSize: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Subtotal</span>
            <span>{money(order.subtotal)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Shipping</span>
            <span>{order.shipping === 0 ? "Free" : money(order.shipping)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 16, marginTop: 4 }}>
            <span>Total</span>
            <span>{money(order.total)}</span>
          </div>
        </div>

        {/* Shipping address */}
        {addr && (
          <>
            <h2 style={{ fontSize: 15, fontWeight: 700, marginTop: 32, marginBottom: 8 }}>Shipping address</h2>
            <div className="order-meta" style={{ lineHeight: 1.6 }}>
              {addr.name && <p style={{ fontWeight: 600, color: "var(--ink)" }}>{addr.name}</p>}
              {addr.line1 && <p>{addr.line1}</p>}
              {addr.line2 && <p>{addr.line2}</p>}
              {(addr.city || addr.state || addr.pincode) && (
                <p>{[addr.city, addr.state, addr.pincode].filter(Boolean).join(", ")}</p>
              )}
              {addr.phone && <p>Phone: {addr.phone}</p>}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
