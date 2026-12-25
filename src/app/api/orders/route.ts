import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { publicStoreClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { email, address, paymentMethod, lines, subtotal, shippingFee, total } = body;

  if (!email || !address || !lines?.length) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  const client = publicStoreClient();
  if (!client) {
    const mockId = crypto.randomUUID();
    return NextResponse.json({ orderId: mockId, orderNumber: "PARV-PREVIEW-0001" });
  }

  // Extract authenticated user if available
  let userId: string | null = null;
  const authHeader = request.headers.get("authorization");
  const accessToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (accessToken) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (url && key) {
      const authClient = createClient(url, key, {
        global: { headers: { Authorization: `Bearer ${accessToken}` } },
        auth: { persistSession: false },
      });
      const { data: { user } } = await authClient.auth.getUser();
      if (user) userId = user.id;
    }
  }

  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  const orderNumber = `PARV-${date}-${rand}`;

  const { data: order, error: orderError } = await client.from("orders").insert({
    order_number: orderNumber,
    user_id: userId,
    email: email.trim().toLowerCase(),
    payment_method: paymentMethod,
    shipping_address: address,
    subtotal,
    shipping_fee: shippingFee,
    total
  }).select("id").single();

  if (orderError) {
    return NextResponse.json({ error: "Failed to create order." }, { status: 500 });
  }

  const items = lines.map((line: { productId: string; productName: string; variantId: string; variantLabel: string; quantity: number; unitPrice: number; total: number }) => ({
    order_id: order.id,
    product_id: line.productId,
    product_name: line.productName,
    variant_id: line.variantId,
    variant_label: line.variantLabel,
    quantity: line.quantity,
    unit_price: line.unitPrice,
    total: line.total
  }));

  await client.from("order_items").insert(items);

  if (paymentMethod === "razorpay") {
    const razorpayKeyId = process.env.RAZORPAY_KEY_ID;
    const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;

    if (razorpayKeyId && razorpayKeySecret) {
      try {
        const rpRes = await fetch("https://api.razorpay.com/v1/orders", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Basic " + btoa(`${razorpayKeyId}:${razorpayKeySecret}`)
          },
          body: JSON.stringify({ amount: total, currency: "INR", receipt: orderNumber })
        });
        const rpOrder = await rpRes.json();
        await client.from("orders").update({ razorpay_order_id: rpOrder.id }).eq("id", order.id);
        return NextResponse.json({ orderId: order.id, orderNumber, razorpayOrderId: rpOrder.id, razorpayKeyId });
      } catch {
        return NextResponse.json({ error: "Payment gateway error." }, { status: 500 });
      }
    }
  }

  await client.from("orders").update({ status: "confirmed" }).eq("id", order.id);
  return NextResponse.json({ orderId: order.id, orderNumber });
}
