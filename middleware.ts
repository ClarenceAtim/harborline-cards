import { NextResponse, type NextRequest } from "next/server";
import { isChinaRequest } from "./lib/cn-geo";

// Block traffic from China (CN only, not HK/TW; owner decision 2026-12-13:
// no clients from China, repeated bot sessions from CN IPs) before any page
// loads. On Render, Cloudflare passes cf-ipcountry / cf-connecting-ip to the
// origin; isChinaRequest also falls back to a bundled CN IP-range lookup
// (see lib/cn-geo.ts) and keeps the x-vercel-ip-country check for Vercel.
// Missing/private IPs (Render health checks, local dev) are allowed.
export default function middleware(request: NextRequest) {
  if (isChinaRequest(request.headers)) {
    return new NextResponse("This site is not available in your region.", {
      status: 403,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
