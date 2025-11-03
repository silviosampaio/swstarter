import sql from "../db/db";

export interface QueryLogData {
  query_text: string;
  search_type: "people" | "movies";
  response_time_ms: number;
  results_count: number;
  from_cache?: boolean;
}

export async function logQuery(data: QueryLogData): Promise<void> {
  try {
    await sql`
      INSERT INTO queries_log (
        query_text,
        search_type,
        response_time_ms,
        results_count,
        from_cache
      ) VALUES (
        ${data.query_text},
        ${data.search_type},
        ${data.response_time_ms},
        ${data.results_count},
        ${data.from_cache ?? false}
      )
    `;
  } catch (error) {
    console.error("Failed to log query:", error);
    // Don't throw - logging failures shouldn't break the API
  }
}

export async function getQueryLogs(limit = 100) {
  try {
    return await sql`
      SELECT * FROM queries_log
      ORDER BY created_at DESC
      LIMIT ${limit}
    `;
  } catch (error) {
    console.error("Failed to get query logs:", error);
    return [];
  }
}
