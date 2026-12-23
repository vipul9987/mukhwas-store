import { NextResponse } from "next/server";
import { getStore } from "@/services/store";

export async function GET() {
  const { content } = await getStore();
  return NextResponse.json({ products: content.products });
}
