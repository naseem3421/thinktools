import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { ADDON_PRODUCTS } from "@/data/products";
import { verifyDownloadToken } from "@/lib/downloadToken";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const requestedFile = (searchParams.get("file") || "main").trim();
    const token = searchParams.get("token") || "";

    // 1. Strict Cryptographic Token Verification (no order_id-only bypass)
    if (!token) {
      return NextResponse.json(
        {
          error:
            "Access Denied: A valid signed download token is required. Please open the link sent to your registered email.",
        },
        { status: 403 }
      );
    }

    const verification = verifyDownloadToken(token);
    if (!verification.valid || !verification.payload) {
      return NextResponse.json(
        {
          error:
            verification.error ||
            "Access Denied: Invalid or expired download token. Please open the link sent to your registered email.",
        },
        { status: 403 }
      );
    }

    const allowedAddonIds: string[] = Array.isArray(verification.payload.addon_ids)
      ? verification.payload.addon_ids
      : [];

    // Reject unknown file keys (prevents path traversal)
    if (requestedFile !== "main" && !ADDON_PRODUCTS[requestedFile]) {
      return NextResponse.json(
        { error: "Invalid file requested." },
        { status: 400 }
      );
    }

    // Strictly verify add-on entitlement: a token with no add-ons cannot download any add-on
    if (requestedFile !== "main" && !allowedAddonIds.includes(requestedFile)) {
      return NextResponse.json(
        {
          error: "Access Denied: Your order does not include this add-on product.",
        },
        { status: 403 }
      );
    }

    let targetFilePath = "";
    let downloadFilename = "";
    let isZip = true;

    // 2. Locate the requested file exclusively inside private storage/downloads
    if (requestedFile === "main") {
      const candidateMainPaths = [
        path.join(process.cwd(), "storage", "downloads", "Construction Calculator Pro.zip"),
        path.join(process.cwd(), "storage", "downloads", "Construction_Calculator_Pro_Excel.zip"),
      ];

      for (const p of candidateMainPaths) {
        if (fs.existsSync(p)) {
          targetFilePath = p;
          break;
        }
      }
      downloadFilename = "Construction_Calculator_Pro.zip";
      isZip = true;
    } else {
      const addonObj = ADDON_PRODUCTS[requestedFile];
      const baseName = addonObj
        ? addonObj.title.replace(/[^a-zA-Z0-9_-]/g, "_")
        : requestedFile;

      const candidateAddonPaths = [
        path.join(process.cwd(), "storage", "downloads", "addons", `${requestedFile}.zip`),
        path.join(process.cwd(), "storage", "downloads", "addons", `${requestedFile}.xlsx`),
      ];

      for (const p of candidateAddonPaths) {
        if (fs.existsSync(p)) {
          targetFilePath = p;
          const ext = path.extname(p).toLowerCase();
          isZip = ext === ".zip";
          downloadFilename = `${baseName}${ext}`;
          break;
        }
      }
    }

    if (!targetFilePath || !fs.existsSync(targetFilePath)) {
      return NextResponse.json(
        {
          error: "File is being prepared. Please try again or download directly from your email.",
        },
        { status: 404 }
      );
    }

    // 3. Read and stream file with appropriate download headers
    const stat = fs.statSync(targetFilePath);
    const fileBuffer = fs.readFileSync(targetFilePath);

    const contentType = isZip
      ? "application/zip"
      : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${downloadFilename}"`,
        "Content-Length": stat.size.toString(),
        "Cache-Control": "private, no-cache, no-store, must-revalidate",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Download API error:", error);
    return NextResponse.json(
      { error: "Internal server error processing download." },
      { status: 500 }
    );
  }
}
