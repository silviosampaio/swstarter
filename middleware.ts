import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { RateLimiterMemory } from "rate-limiter-flexible";

const rateLimiter = new RateLimiterMemory({
  points: 100,
  duration: 60,
  blockDuration: 60,
});

const VALID_API_KEYS = new Set([process.env.API_KEY || "dev-key-12345"]);

export async function middleware(request: NextRequest) {
  // Skip middleware for OpenAPI documentation endpoint
  if (request.nextUrl.pathname === "/api/openapi") {
    return NextResponse.next();
  }

  const apiKey = request.headers.get("x-api-key");

  if (!apiKey) {
    return NextResponse.json(
      { error: "API key is required. Please provide X-API-Key header." },
      { status: 401 }
    );
  }

  if (!VALID_API_KEYS.has(apiKey)) {
    return NextResponse.json(
      { error: "Invalid or inactive API key" },
      { status: 401 }
    );
  }

  const ip = request.ip ?? request.headers.get("x-forwarded-for") ?? "unknown";
  const rateLimitKey = `${ip}:${apiKey}`;

  try {
    const rateLimiterRes = await rateLimiter.consume(rateLimitKey);

    const response = NextResponse.next();
    response.headers.set("X-RateLimit-Limit", "100");
    response.headers.set(
      "X-RateLimit-Remaining",
      rateLimiterRes.remainingPoints.toString()
    );
    response.headers.set(
      "X-RateLimit-Reset",
      new Date(Date.now() + rateLimiterRes.msBeforeNext).toISOString()
    );

    return response;
  } catch (rateLimiterRes: any) {
    const retryAfter = Math.ceil(rateLimiterRes.msBeforeNext / 1000) || 60;

    return NextResponse.json(
      {
        error: "Rate limit exceeded. Too many requests.",
        retryAfter,
      },
      {
        status: 429,
        headers: {
          "Retry-After": retryAfter.toString(),
          "X-RateLimit-Limit": "100",
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": new Date(
            Date.now() + retryAfter * 1000
          ).toISOString(),
        },
      }
    );
  }
}

export const config = {
  matcher: ["/api/:path*"],
};
