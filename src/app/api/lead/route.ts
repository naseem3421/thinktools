import { NextResponse } from "next/server";
import { logCheckoutLead } from "@/lib/leadLog";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const { leadId, name, email, phone, product, amountInr, note } = body;

    if (!leadId || !email) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    // Fire-and-forget write to "Checkout Leads" tab so abandoned Step-2 visitors can be followed up
    await logCheckoutLead({
      orderId: String(leadId),
      status: "Initiated",
      name: typeof name === "string" ? name.trim() : "",
      email: typeof email === "string" ? email.trim() : "",
      phone: typeof phone === "string" ? phone.trim() : "",
      product: typeof product === "string" ? product : "Construction Calculator Pro",
      amountInr: typeof amountInr === "number" ? amountInr : 299,
      note: typeof note === "string" ? note : "Step 1 Proceed",
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
