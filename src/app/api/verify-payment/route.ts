import { NextResponse } from "next/server";
import crypto from "crypto";
import Razorpay from "razorpay";
import { sendOrderDeliveryEmail } from "@/lib/mailer";
import { PRODUCTS, ADDON_PRODUCTS } from "@/data/products";
import { extractMetaCookies } from "@/lib/metaCapi";
import { generateDownloadToken } from "@/lib/downloadToken";
import { logCheckoutLead } from "@/lib/leadLog";
import {
  dispatchCapiPurchaseWithIdempotency,
  claimEmailDelivery,
  markEmailSent,
  releaseEmailClaim,
  claimSheetSync,
} from "@/lib/orderStore";

// In-memory cache of processed payment IDs to prevent duplicate fulfillment on rapid retries within the same node process
const processedPayments = new Set<string>();

export async function POST(request: Request) {
  try {
    const keyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json(
        { success: false, message: "Razorpay secret key is not configured on the server." },
        { status: 401 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

    // Validate required fields
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        {
          success: false,
          message: "Missing required payment parameters: razorpay_order_id, razorpay_payment_id, or razorpay_signature.",
        },
        { status: 400 }
      );
    }

    // Algorithm: HMAC-SHA256(order_id + "|" + payment_id, KEY_SECRET)
    const expectedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    // Secure timing-safe signature comparison
    const isAuthentic =
      expectedSignature.length === razorpay_signature.length &&
      crypto.timingSafeEqual(
        Buffer.from(expectedSignature, "utf-8"),
        Buffer.from(razorpay_signature, "utf-8")
      );

    if (!isAuthentic) {
      return NextResponse.json(
        {
          success: false,
          message: "Payment verification failed: Signature mismatch.",
        },
        { status: 400 }
      );
    }

    // Fetch authoritative order from Razorpay server (never trust browser addon_ids or product_slug)
    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
    let rzpOrder: { amount?: number | string; notes?: Record<string, unknown> };
    try {
      rzpOrder = (await razorpay.orders.fetch(razorpay_order_id)) as {
        amount?: number | string;
        notes?: Record<string, unknown>;
      };
    } catch (fetchErr) {
      console.error("[VerifyPayment] Failed to fetch Razorpay order:", fetchErr);
      return NextResponse.json(
        { success: false, message: "Unable to verify order details with Razorpay." },
        { status: 502 }
      );
    }

    const orderNotes = (rzpOrder?.notes || {}) as Record<string, unknown>;
    const rawOrderAddons = orderNotes.addon_ids;
    const rawAddonIds = Array.isArray(rawOrderAddons)
      ? rawOrderAddons
      : typeof rawOrderAddons === "string" && rawOrderAddons
      ? rawOrderAddons.split(",")
      : [];

    const idStrings: string[] = Array.from(new Set((rawAddonIds as unknown[]).map((id) => String(id).trim())));
    const validAddonIds: string[] = idStrings.filter((id) => Boolean(ADDON_PRODUCTS[id]));

    const productSlug = String(orderNotes.product_slug || "construction-calculator-pro");
    const productObj = PRODUCTS[productSlug];
    if (!productObj) {
      return NextResponse.json(
        { success: false, message: "Unknown product in Razorpay order." },
        { status: 400 }
      );
    }
    const basePrice = productObj.price;
    const addonsTotal = validAddonIds.reduce((sum: number, id: string) => sum + ADDON_PRODUCTS[id].price, 0);
    const isCompleteBundle = validAddonIds.length >= 6;
    const isBundleApplied = validAddonIds.length >= 3;
    const bundleDiscount = isCompleteBundle ? 194 : isBundleApplied ? 97 : 0;
    const totalPriceInRupees = basePrice + addonsTotal - bundleDiscount;
    const totalAmountPaise = Math.round(totalPriceInRupees * 100);

    const productTitle = productObj.title;
    const fullOrderTitle = validAddonIds.length
      ? `${productTitle} + ${validAddonIds.length} Add-on${validAddonIds.length > 1 ? "s" : ""}`
      : productTitle;

    // Fast in-memory deduplication check
    const isFirstFulfillment = !processedPayments.has(razorpay_payment_id);
    if (isFirstFulfillment) {
      processedPayments.add(razorpay_payment_id);
      if (processedPayments.size > 10000) {
        const first = processedPayments.values().next().value;
        if (first) processedPayments.delete(first);
      }
    }

    const recipientEmail = body.customer_email || body.email;

    // Persistent atomic claim for email delivery (guarantees webhook vs browser race conditions never duplicate)
    const shouldSendEmail =
      isFirstFulfillment &&
      (await claimEmailDelivery(razorpay_order_id || razorpay_payment_id, {
        paymentId: razorpay_payment_id,
        email: recipientEmail,
        name: body.customer_name || body.name,
        addonIds: validAddonIds,
        amount: totalPriceInRupees,
        productSlug,
      }));

    // Persistent atomic claim for Google Sheets sync
    const dedicatedSheetUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    const shouldSyncSheet =
      isFirstFulfillment &&
      (await claimSheetSync(razorpay_order_id || razorpay_payment_id));

    // If an independent legacy sales webhook is configured, notify it safely
    if (dedicatedSheetUrl && shouldSyncSheet && dedicatedSheetUrl !== process.env.GOOGLE_SHEETS_LEADS_WEBHOOK_URL) {
      try {
        const ctrl = new AbortController();
        const timeout = setTimeout(() => ctrl.abort(), 10000);
        await fetch(dedicatedSheetUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            secret: process.env.GOOGLE_SHEETS_LEADS_SECRET || "",
            event: "payment.captured",
            payload: {
              payment: {
                entity: {
                  id: razorpay_payment_id,
                  order_id: razorpay_order_id,
                  amount: totalAmountPaise,
                  method: body.method || "upi",
                  status: "captured",
                  name: body.customer_name || "Customer",
                  email: body.customer_email || "",
                  contact: body.customer_phone || "",
                  notes: {
                    product_title: fullOrderTitle,
                    product_slug: productSlug,
                    addon_ids: validAddonIds.join(","),
                    addon_titles: validAddonIds.map((id) => ADDON_PRODUCTS[id].title).join(", "),
                    customer_name: body.customer_name || "",
                    customer_email: body.customer_email || "",
                    customer_phone: body.customer_phone || "",
                  },
                },
              },
            },
          }),
          redirect: "follow",
          signal: ctrl.signal,
        }).finally(() => clearTimeout(timeout));
      } catch (sheetError) {
        console.error("Failed to forward transaction to dedicated Google Sheet webhook:", sheetError);
      }
    }

    // Mark the lead row as Paid and record to main Sales tab in Google Sheet (background, non-blocking)
    logCheckoutLead({
      orderId: razorpay_order_id,
      status: "Paid",
      name: body.customer_name,
      email: body.customer_email,
      phone: body.customer_phone,
      product: fullOrderTitle,
      amountInr: totalPriceInRupees,
      paymentId: razorpay_payment_id,
      method: body.method || "upi",
    }).catch((sheetErr) => {
      console.error("[VerifyPayment] Failed to sync sale to Google Sheet:", sheetErr);
    });

    // Automatically dispatch instant digital delivery email with download links
    if (recipientEmail && shouldSendEmail) {
      const emailKey = razorpay_order_id || razorpay_payment_id;
      try {
        const emailPromise = sendOrderDeliveryEmail({
          toEmail: recipientEmail,
          customerName: body.customer_name || body.name || "Valued Builder",
          orderId: razorpay_order_id,
          paymentId: razorpay_payment_id,
          productTitle: fullOrderTitle,
          addonIds: validAddonIds,
        });
        const timeoutPromise = new Promise<{ success: false; message: string }>((resolve) =>
          setTimeout(() => resolve({ success: false, message: "SMTP timeout" }), 8000)
        );
        const emailRes = await Promise.race([emailPromise, timeoutPromise]);
        if (emailRes.success) {
          await markEmailSent(emailKey);
        } else {
          await releaseEmailClaim(emailKey);
          console.error("Email delivery failed or timed out:", emailRes.message);
        }
      } catch (emailErr) {
        console.error("Email delivery error:", emailErr);
        await releaseEmailClaim(emailKey);
      }
    }

    // Single authoritative CAPI Purchase dispatch with persistent atomic idempotency
    // Checks order.capi_purchase_sent before sending; sets to true after successful send.
    // Event ID is strictly String(razorpay_order_id) matching browser pixel eventID.
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      undefined;
    const userAgent = request.headers.get("user-agent") || undefined;
    const { fbp, fbc, externalId } = extractMetaCookies(request.headers.get("cookie"));

    try {
      const capiResult = await dispatchCapiPurchaseWithIdempotency({
        orderId: razorpay_order_id,
        amount: totalPriceInRupees,
        currency: "INR",
        productSlug,
        fullOrderTitle,
        contentIds: [productSlug, ...validAddonIds],
        user: {
          email: recipientEmail,
          phone: body.customer_phone || body.phone || body.contact,
          name: body.customer_name || body.name,
          ip: clientIp,
          userAgent,
          fbp,
          fbc,
          externalId,
        },
        eventSourceUrl: `https://thinktools.in/p/${productSlug}/download`,
      });

      if (!capiResult.success && !capiResult.alreadySent) {
        console.warn(`[CAPI] Order ${razorpay_order_id} CAPI dispatch warning: ${capiResult.reason || "unknown"}`);
      }
    } catch (capiError) {
      // Do not log PII or access tokens
      console.error(
        `[CAPI] Exception during CAPI dispatch execution for order ${razorpay_order_id}:`,
        capiError instanceof Error ? capiError.message : "unknown"
      );
    }

    // Generate cryptographically signed, permanent download token
    const downloadToken = generateDownloadToken({
      order_id: razorpay_order_id,
      addon_ids: validAddonIds,
      product_slug: productSlug,
      hoursValid: 8760,
    });

    return NextResponse.json({
      success: true,
      message: "Payment verified successfully.",
      order_id: razorpay_order_id,
      payment_id: razorpay_payment_id,
      download_token: downloadToken,
    });
  } catch (error: unknown) {
    console.error("Payment signature verification error:", error);
    const err = error as { message?: string };
    return NextResponse.json(
      {
        success: false,
        message: err?.message || "Internal server error during payment verification.",
      },
      { status: 500 }
    );
  }
}
