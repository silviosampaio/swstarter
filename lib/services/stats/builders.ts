import type { QueryStats } from "./types";

export function buildEmptyStats(): QueryStats {
  return {
    topQueries: [],
    averageResponseTime: { people: 0, movies: 0, overall: 0 },
    mostPopularHour: { hour: 0, count: 0 },
    totalQueriesByType: { people: 0, movies: 0 },
    emptyResultsRate: { percentage: 0, count: 0, total: 0 },
    lastUpdated: new Date().toISOString(),
  };
}

export function buildStatsFromResults(
  topQueriesResult: any[],
  avgResponseTime: { byType: any[]; overall: any[] },
  popularHourResult: any[],
  totalByTypeResult: any[],
  emptyResultsResult: any[]
): QueryStats {
  return {
    topQueries: topQueriesResult.map((row) => ({
      query: row.query,
      search_type: row.search_type as "people" | "movies",
      count: Number(row.count),
      percentage: Number(row.percentage),
      cached_count: Number(row.cached_count),
      cached_percentage: Number(row.cached_percentage || 0),
    })),
    averageResponseTime: {
      people: Number(
        avgResponseTime.byType.find((r) => r.search_type === "people")
          ?.avg_time || 0
      ),
      movies: Number(
        avgResponseTime.byType.find((r) => r.search_type === "movies")
          ?.avg_time || 0
      ),
      overall: Number(avgResponseTime.overall[0]?.avg_time || 0),
    },
    mostPopularHour: {
      hour: Number(popularHourResult[0]?.hour || 0),
      count: Number(popularHourResult[0]?.count || 0),
    },
    totalQueriesByType: {
      people: Number(
        totalByTypeResult.find((r) => r.search_type === "people")?.count || 0
      ),
      movies: Number(
        totalByTypeResult.find((r) => r.search_type === "movies")?.count || 0
      ),
    },
    emptyResultsRate: {
      percentage: Number(emptyResultsResult[0]?.percentage || 0),
      count: Number(emptyResultsResult[0]?.empty_count || 0),
      total: Number(emptyResultsResult[0]?.total_count || 0),
    },
    lastUpdated: new Date().toISOString(),
  };
}
