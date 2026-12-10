import { NextResponse } from "next/server";
import { verifyDownloadToken } from "@/lib/downloadToken";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token") || "";

  if (!token) {
    return NextResponse.json({ valid: false }, { status: 403 });
  }

  const verification = verifyDownloadToken(token);
  if (!verification.valid || !verification.payload) {
    return NextResponse.json({ valid: false }, { status: 403 });
  }

  return NextResponse.json({
    valid: true,
    order_id: verification.payload.order_id,
    addon_ids: verification.payload.addon_ids || [],
    product_slug: verification.payload.product_slug || "construction-calculator-pro",
  });
}
