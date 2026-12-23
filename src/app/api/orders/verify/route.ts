import { NextRequest, NextResponse } from "next/server";
import { publicStoreClient } from "@/lib/supabase/server";
import { createHmac } from "crypto";

export async function POST(request: NextRequest) {
  const { orderId, razorpayPaymentId, razorpayOrderId, razorpaySignature } = await request.json();

  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return NextResponse.json({ error: "Payment verification not configured." }, { status: 500 });

  const body = razorpayOrderId + "|" + razorpayPaymentId;
  const expectedSignature = createHmac("sha256", secret).update(body).digest("hex");

  if (expectedSignature !== razorpaySignature) {
    return NextResponse.json({ error: "Payment verification failed." }, { status: 400 });
  }

  const client = publicStoreClient();
  if (client) {
    await client.from("orders").update({
      status: "confirmed",
      payment_status: "paid",
      razorpay_payment_id: razorpayPaymentId
    }).eq("id", orderId);
  }

  return NextResponse.json({ success: true });
}
