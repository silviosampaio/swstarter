import sql from "../../db/db";

/**
 * Check if queries_log has data
 */
export async function hasQueryData(): Promise<boolean> {
  const result = await sql`SELECT COUNT(*) as total FROM queries_log`;
  return Number(result[0]?.total || 0) > 0;
}

/**
 * Fetch top queries with cache stats
 */
export async function fetchTopQueries() {
  return await sql`
    SELECT 
      query_text as query,
      search_type,
      COUNT(*) as count,
      ROUND(COUNT(*) * 100.0 / NULLIF((SELECT COUNT(*) FROM queries_log), 0), 2) as percentage,
      COUNT(*) FILTER (WHERE from_cache = true) as cached_count,
      ROUND(COUNT(*) FILTER (WHERE from_cache = true) * 100.0 / NULLIF(COUNT(*), 0), 2) as cached_percentage
    FROM queries_log
    GROUP BY query_text, search_type
    ORDER BY count DESC
    LIMIT 5
  `;
}

/**
 * Fetch average response times by type and overall
 */
export async function fetchAverageResponseTimes() {
  const byType = await sql`
    SELECT 
      search_type,
      ROUND(AVG(response_time_ms)) as avg_time
    FROM queries_log
    GROUP BY search_type
  `;

  const overall = await sql`
    SELECT ROUND(AVG(response_time_ms)) as avg_time
    FROM queries_log
  `;

  return { byType, overall };
}

/**
 * Fetch most popular hour
 */
export async function fetchMostPopularHour() {
  return await sql`
    SELECT 
      EXTRACT(HOUR FROM created_at) as hour,
      COUNT(*) as count
    FROM queries_log
    GROUP BY hour
    ORDER BY count DESC
    LIMIT 1
  `;
}

/**
 * Fetch total queries by type
 */
export async function fetchTotalByType() {
  return await sql`
    SELECT 
      search_type,
      COUNT(*) as count
    FROM queries_log
    GROUP BY search_type
  `;
}

/**
 * Fetch empty results rate
 */
export async function fetchEmptyResultsRate() {
  return await sql`
    SELECT 
      COUNT(*) FILTER (WHERE results_count = 0) as empty_count,
      COUNT(*) as total_count,
      ROUND(COUNT(*) FILTER (WHERE results_count = 0) * 100.0 / NULLIF(COUNT(*), 0), 2) as percentage
    FROM queries_log
  `;
}

/**
 * Save stats to cache
 */
export async function saveStatsToCache(stats: any): Promise<void> {
  await sql`
    INSERT INTO query_stats (stats_data)
    VALUES (${sql.json(stats)})
  `;
}

/**
 * Fetch latest cached stats
 */
export async function fetchLatestCachedStats() {
  return await sql`
    SELECT stats_data, computed_at
    FROM query_stats
    ORDER BY computed_at DESC
    LIMIT 1
  `;
}
