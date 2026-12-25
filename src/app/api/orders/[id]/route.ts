import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { publicStoreClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const client = publicStoreClient();
  if (!client) return NextResponse.json({ error: "Not available in preview." }, { status: 404 });

  const { data: order } = await client.from("orders").select("*").eq("id", id).single();
  if (!order) return NextResponse.json({ error: "Order not found." }, { status: 404 });

  // Auth check: only allow the order owner to view the order
  if (order.user_id) {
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
    if (userId !== order.user_id) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 403 });
    }
  }

  const { data: items } = await client.from("order_items").select("*").eq("order_id", id);

  return NextResponse.json({ ...order, items: items ?? [] });
}
