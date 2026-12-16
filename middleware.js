// Vercel Edge Middleware
// Blocks requests from Mainland China, Hong Kong, Macao and Taiwan.
// Vercel supplies the x-vercel-ip-country header on every request at the edge.

import { next } from "@vercel/functions/middleware";

export const config = {
  // Run for every request, including images and static assets
  matcher: "/(.*)",
};

const BLOCKED_COUNTRIES = ["CN", "HK", "MO", "TW"];

export default function middleware(request) {
  try {
    const country = (request.headers.get("x-vercel-ip-country") || "").toUpperCase();

    if (BLOCKED_COUNTRIES.includes(country)) {
      return new Response(
        "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>Not available</title><meta name=\"robots\" content=\"noindex\"></head><body style=\"font-family:system-ui,-apple-system,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;color:#1e293b\"><p style=\"font-size:18px\">This site is not available in your region.</p></body></html>",
        {
          status: 403,
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "no-store",
          },
        }
      );
    }
  } catch (e) {
    // If header reading fails for any reason, allow the request through
  }

  // Continue to the requested page without triggering a loop
  return next();
}
