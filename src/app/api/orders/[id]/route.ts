import { NextRequest, NextResponse } from "next/server";
import { publicStoreClient } from "@/lib/supabase/server";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const client = publicStoreClient();
  if (!client) return NextResponse.json({ error: "Not available in preview." }, { status: 404 });

  const { data: order } = await client.from("orders").select("*").eq("id", id).single();
  if (!order) return NextResponse.json({ error: "Order not found." }, { status: 404 });

  const { data: items } = await client.from("order_items").select("*").eq("order_id", id);

  return NextResponse.json({ ...order, items: items ?? [] });
}
