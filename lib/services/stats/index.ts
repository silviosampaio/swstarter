import {
  hasQueryData,
  fetchTopQueries,
  fetchAverageResponseTimes,
  fetchMostPopularHour,
  fetchTotalByType,
  fetchEmptyResultsRate,
  saveStatsToCache,
  fetchLatestCachedStats,
} from "./queries";
import { buildEmptyStats, buildStatsFromResults } from "./builders";
import type { QueryStats } from "./types";

export type { QueryStats } from "./types";

export async function recomputeStats(): Promise<QueryStats> {
  try {
    if (!(await hasQueryData())) {
      return buildEmptyStats();
    }

    // Fetch all metrics in parallel
    const [
      topQueriesResult,
      avgResponseTime,
      popularHourResult,
      totalByTypeResult,
      emptyResultsResult,
    ] = await Promise.all([
      fetchTopQueries(),
      fetchAverageResponseTimes(),
      fetchMostPopularHour(),
      fetchTotalByType(),
      fetchEmptyResultsRate(),
    ]);

    // Build stats object
    const stats = buildStatsFromResults(
      topQueriesResult,
      avgResponseTime,
      popularHourResult,
      totalByTypeResult,
      emptyResultsResult
    );

    await saveStatsToCache(stats);
    console.log("- Statistics computed and cached");

    return stats;
  } catch (error) {
    throw error;
  }
}

export async function getStats(): Promise<QueryStats | null> {
  try {
    const result = await fetchLatestCachedStats();

    if (result.length === 0) {
      return await recomputeStats();
    }

    return result[0].stats_data as QueryStats;
  } catch (error) {
    return null;
  }
}
