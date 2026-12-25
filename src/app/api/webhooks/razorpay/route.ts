import { NextRequest, NextResponse } from "next/server";
import { createHmac } from "crypto";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: NextRequest) {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return NextResponse.json({ error: "Webhook secret not configured." }, { status: 500 });
  }

  const rawBody = await request.text();
  const signature = request.headers.get("x-razorpay-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing signature." }, { status: 400 });
  }

  const expectedSignature = createHmac("sha256", webhookSecret).update(rawBody).digest("hex");
  if (expectedSignature !== signature) {
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json({ error: "Database not configured." }, { status: 500 });
  }

  const supabase = createClient(supabaseUrl, supabaseKey);
  const payload = JSON.parse(rawBody);
  const event = payload.event as string;
  const razorpayOrderId = payload.payload?.payment?.entity?.order_id as string | undefined;

  if (!razorpayOrderId) {
    return NextResponse.json({ ok: true });
  }

  if (event === "payment.captured") {
    await supabase
      .from("orders")
      .update({ payment_status: "paid", status: "confirmed" })
      .eq("razorpay_order_id", razorpayOrderId);
  } else if (event === "payment.failed") {
    await supabase
      .from("orders")
      .update({ payment_status: "failed" })
      .eq("razorpay_order_id", razorpayOrderId);
  }

  return NextResponse.json({ ok: true });
}
