import { NextResponse } from "next/server";

/**
 * First-party endpoint for Meta client-side Parameter Builder (getIpFn).
 * Returns the visitor's IPv6/IPv4 address from request headers as plain text,
 * or an empty string when unavailable (e.g. localhost).
 */
export async function GET(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const candidates = forwarded
    ? forwarded.split(",").map((ip) => ip.trim()).filter(Boolean)
    : [];
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) candidates.push(realIp);

  // Prefer public IPv6 first, then public IPv4 (Meta getIpFn best practice)
  const ipv6 = candidates.find((ip) => ip.includes(":") && !ip.startsWith("::1") && !ip.startsWith("fe80:"));
  const ipv4 = candidates.find((ip) => !ip.includes(":") && ip !== "127.0.0.1");
  const chosen = ipv6 || ipv4 || candidates[0] || "";

  return new NextResponse(chosen, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
