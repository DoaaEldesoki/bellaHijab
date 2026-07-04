import { NextRequest, NextResponse } from "next/server";
import { getProducts, upsertProduct } from "@/lib/db";
import { Product } from "@/lib/types";

export async function GET() {
  return NextResponse.json(getProducts());
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as Product;
  if (!body.id) {
    body.id = "p" + Date.now();
  }
  const saved = upsertProduct(body);
  return NextResponse.json(saved);
}
