"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { money } from "@/lib/utils/money";

type OrderData = { id: string; order_number: string; email: string; status: string; payment_method: string; shipping_address: { fullName: string; line1: string; line2?: string; city: string; state: string; pincode: string; phone: string }; subtotal: number; shipping_fee: number; total: number; items: { product_name: string; variant_label: string; quantity: number; total: number }[] };

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order");
  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderId) { setLoading(false); return; }
    fetch(`/api/orders/${orderId}`).then(r => r.json()).then(data => { if (data.id) setOrder(data); setLoading(false); }).catch(() => setLoading(false));
  }, [orderId]);

  if (loading) return <p>Loading order details...</p>;
  if (!order) return <><h1>Order not found</h1><Link className="btn" href="/shop/">Continue shopping</Link></>;

  return <div className="confirmation">
    <div className="confirmation-header">
      <span className="confirmation-icon" aria-hidden="true">✓</span>
      <h1>Thank you for your order!</h1>
      <p>Order <strong>{order.order_number}</strong></p>
      <p>A confirmation email will be sent to <strong>{order.email}</strong></p>
    </div>

    <section className="confirmation-section">
      <h2>Order details</h2>
      <ul className="summary-lines">{order.items.map((item, i) => <li key={i}>
        <div><strong>{item.product_name}</strong><p>{item.variant_label} × {item.quantity}</p></div>
        <strong>{money(item.total)}</strong>
      </li>)}</ul>
      <div className="summary-row"><span>Subtotal</span><span>{money(order.subtotal)}</span></div>
      <div className="summary-row"><span>Shipping</span><span>{order.shipping_fee === 0 ? "Free" : money(order.shipping_fee)}</span></div>
      <div className="summary-row summary-total"><strong>Total</strong><strong>{money(order.total)}</strong></div>
    </section>

    <section className="confirmation-section">
      <h2>Delivery address</h2>
      <address>
        {order.shipping_address.fullName}<br />
        {order.shipping_address.line1}<br />
        {order.shipping_address.line2 && <>{order.shipping_address.line2}<br /></>}
        {order.shipping_address.city}, {order.shipping_address.state} {order.shipping_address.pincode}<br />
        Phone: {order.shipping_address.phone}
      </address>
    </section>

    <section className="confirmation-section">
      <h2>Payment</h2>
      <p>{order.payment_method === "cod" ? "Cash on Delivery" : "Paid online via Razorpay"}</p>
    </section>

    <div className="confirmation-actions">
      <Link className="btn" href="/shop/">Continue shopping</Link>
      <Link className="text-link" href="/account/orders/">View order history</Link>
    </div>
  </div>;
}

export default function ConfirmationPage() {
  return <main id="main" className="wrap inner-page">
    <Suspense fallback={<p>Loading...</p>}>
      <ConfirmationContent />
    </Suspense>
  </main>;
}
