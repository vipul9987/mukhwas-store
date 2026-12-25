"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { readCart } from "@/hooks/use-cart";
import { useAuth } from "@/hooks/use-auth";
import { money } from "@/lib/utils/money";

type CartLine = { productId: string; productName: string; variantId: string; variantLabel: string; quantity: number; unitPrice: number; total: number };
type Address = { fullName: string; phone: string; line1: string; line2: string; city: string; state: string; pincode: string };

const FREE_SHIPPING_THRESHOLD = 49900;
const SHIPPING_FEE = 4900;

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", "Gujarat",
  "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh",
  "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",
  "Uttarakhand", "West Bengal", "Chandigarh", "Puducherry", "Ladakh",
  "Jammu and Kashmir", "Andaman and Nicobar Islands", "Dadra and Nagar Haveli and Daman and Diu", "Lakshadweep"
];

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [lines, setLines] = useState<CartLine[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"razorpay" | "cod">("cod");
  const [address, setAddress] = useState<Address>({ fullName: "", phone: "", line1: "", line2: "", city: "", state: "", pincode: "" });
  const [email, setEmail] = useState("");

  useEffect(() => {
    async function loadCart() {
      const cart = readCart();
      const entries = Object.entries(cart);
      if (!entries.length) { setLoading(false); return; }
      try {
        const res = await fetch("/api/store");
        const store = await res.json();
        const resolved: CartLine[] = [];
        for (const [variantId, quantity] of entries) {
          for (const product of store.products) {
            const variant = product.variants.find((v: { id: string }) => v.id === variantId);
            if (variant) {
              resolved.push({ productId: product.id, productName: product.name, variantId: variant.id, variantLabel: variant.label, quantity, unitPrice: variant.price, total: variant.price * quantity });
              break;
            }
          }
        }
        setLines(resolved);
      } catch { setError("Failed to load cart data."); }
      setLoading(false);
    }
    loadCart();
  }, []);

  useEffect(() => { if (user?.email) setEmail(user.email); }, [user]);

  const subtotal = lines.reduce((sum, l) => sum + l.total, 0);
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shippingFee;

  function validateForm(): string | null {
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email address.";
    if (address.fullName.trim().length < 2) return "Enter your full name.";
    if (!/^\+?[0-9]{10,15}$/.test(address.phone.replace(/\s/g, ""))) return "Enter a valid phone number.";
    if (address.line1.trim().length < 3) return "Enter your address.";
    if (address.city.trim().length < 2) return "Enter your city.";
    if (!address.state) return "Select your state.";
    if (!/^[0-9]{6}$/.test(address.pincode)) return "Enter a valid 6-digit pincode.";
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validateForm();
    if (err) { setError(err); return; }
    setError(""); setSubmitting(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, address, paymentMethod, lines, subtotal, shippingFee, total })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to place order.");

      if (paymentMethod === "razorpay" && data.razorpayOrderId) {
        const options = {
          key: data.razorpayKeyId,
          amount: total,
          currency: "INR",
          name: "Parv",
          description: "Mukhwas Order",
          order_id: data.razorpayOrderId,
          handler: async function (response: { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }) {
            await fetch("/api/orders/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ orderId: data.orderId, razorpayPaymentId: response.razorpay_payment_id, razorpayOrderId: response.razorpay_order_id, razorpaySignature: response.razorpay_signature })
            });
            localStorage.removeItem("mukhwas-cart");
            router.push(`/checkout/confirmation/?order=${data.orderId}`);
          },
          prefill: { email, contact: address.phone },
          theme: { color: "#08783E" }
        };
        const rzp = new (window as unknown as { Razorpay: new (opts: typeof options) => { open: () => void } }).Razorpay(options);
        rzp.open();
        setSubmitting(false);
      } else {
        localStorage.removeItem("mukhwas-cart");
        router.push(`/checkout/confirmation/?order=${data.orderId}`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  if (loading) return <main id="main" className="wrap inner-page"><p>Loading your bag...</p></main>;
  if (!lines.length) return <main id="main" className="wrap inner-page"><div className="checkout-empty"><h1>Your bag is empty</h1><p>Add some mukhwas before checking out.</p><Link className="btn" href="/shop/">Shop mukhwas</Link></div></main>;

  return <main id="main" className="wrap inner-page">
    <header className="page-heading"><h1>Checkout</h1></header>
    {error && <p className="auth-error" role="alert">{error}</p>}
    <form className="checkout-grid" onSubmit={handleSubmit}>
      <div className="checkout-form">
        <section className="checkout-section">
          <h2>Contact</h2>
          {!user && <p className="checkout-note">Already have an account? <Link href="/account/login/">Log in</Link></p>}
          <div className="auth-field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
        </section>

        <section className="checkout-section">
          <h2>Delivery address</h2>
          <div className="address-grid">
            <div className="auth-field full"><label htmlFor="fullName">Full name</label><input id="fullName" value={address.fullName} onChange={e => setAddress(a => ({ ...a, fullName: e.target.value }))} required /></div>
            <div className="auth-field full"><label htmlFor="phone">Phone</label><input id="phone" type="tel" value={address.phone} onChange={e => setAddress(a => ({ ...a, phone: e.target.value }))} required placeholder="10-digit mobile number" /></div>
            <div className="auth-field full"><label htmlFor="line1">Address line 1</label><input id="line1" value={address.line1} onChange={e => setAddress(a => ({ ...a, line1: e.target.value }))} required /></div>
            <div className="auth-field full"><label htmlFor="line2">Address line 2 (optional)</label><input id="line2" value={address.line2} onChange={e => setAddress(a => ({ ...a, line2: e.target.value }))} /></div>
            <div className="auth-field"><label htmlFor="city">City</label><input id="city" value={address.city} onChange={e => setAddress(a => ({ ...a, city: e.target.value }))} required /></div>
            <div className="auth-field"><label htmlFor="state">State</label><select id="state" value={address.state} onChange={e => setAddress(a => ({ ...a, state: e.target.value }))} required><option value="">Select state</option>{INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}</select></div>
            <div className="auth-field"><label htmlFor="pincode">Pincode</label><input id="pincode" value={address.pincode} onChange={e => setAddress(a => ({ ...a, pincode: e.target.value }))} required pattern="[0-9]{6}" /></div>
          </div>
        </section>

        <section className="checkout-section">
          <h2>Payment</h2>
          <div className="payment-options">
            <label className={`payment-option${paymentMethod === "cod" ? " selected" : ""}`}>
              <input type="radio" name="payment" value="cod" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} />
              <div><strong>Cash on Delivery</strong><p>Pay when your order arrives</p></div>
            </label>
            <label className={`payment-option${paymentMethod === "razorpay" ? " selected" : ""}`}>
              <input type="radio" name="payment" value="razorpay" checked={paymentMethod === "razorpay"} onChange={() => setPaymentMethod("razorpay")} />
              <div><strong>Pay Online</strong><p>UPI, Cards, Netbanking via Razorpay</p></div>
            </label>
          </div>
        </section>
      </div>

      <aside className="checkout-summary">
        <h2>Order summary</h2>
        <ul className="summary-lines">{lines.map(l => <li key={l.variantId}>
          <div><strong>{l.productName}</strong><p>{l.variantLabel} × {l.quantity}</p></div>
          <strong>{money(l.total)}</strong>
        </li>)}</ul>
        <div className="summary-row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
        <div className="summary-row"><span>Shipping</span><span>{shippingFee === 0 ? "Free" : money(shippingFee)}</span></div>
        {shippingFee > 0 && <p className="shipping-hint">Free shipping on orders above {money(FREE_SHIPPING_THRESHOLD)}</p>}
        <div className="summary-row summary-total"><strong>Total</strong><strong>{money(total)}</strong></div>
        <button className="btn checkout-btn" type="submit" disabled={submitting}>
          {submitting ? "Processing..." : paymentMethod === "cod" ? "Place order (COD)" : "Pay now"}
        </button>
      </aside>
    </form>
  </main>;
}
