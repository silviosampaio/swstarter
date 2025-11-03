import { NextRequest, NextResponse } from "next/server";
import { searchFilms } from "@/lib/external/swapi";
import { logQuery } from "@/lib/logging/query-logger";
import { SearchQuerySchema } from "@/lib/schemas/api";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  // Validate query parameters with Zod
  const validation = SearchQuerySchema.safeParse({
    search: searchParams.get("search"),
  });

  if (!validation.success) {
    return NextResponse.json(
      { error: validation.error.issues[0].message },
      { status: 400 }
    );
  }

  const { search: query } = validation.data;

  const startTime = performance.now();

  try {
    const results = await searchFilms(query);
    const responseTime = Math.round(performance.now() - startTime);

    // Heuristic: response < 100ms likely came from cache
    const fromCache = responseTime < 100;

    // Log query asynchronously (don't await to avoid blocking response)
    logQuery({
      query_text: query,
      search_type: "movies",
      response_time_ms: responseTime,
      results_count: results.length,
      from_cache: fromCache,
    }).catch(() => {});

    return NextResponse.json({ results });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to search films" },
      { status: 500 }
    );
  }
}
