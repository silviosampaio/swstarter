export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS queries_log (
 id SERIAL PRIMARY KEY,
 query_text TEXT NOT NULL,
 search_type VARCHAR(10) NOT NULL CHECK (search_type IN ('people', 'movies')),
 response_time_ms INTEGER NOT NULL,
 results_count INTEGER NOT NULL DEFAULT 0,
 from_cache BOOLEAN NOT NULL DEFAULT FALSE,
 created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_queries_log_search_type ON queries_log(search_type);
CREATE INDEX IF NOT EXISTS idx_queries_log_created_at ON queries_log(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_queries_log_query_text ON queries_log(query_text);

CREATE TABLE IF NOT EXISTS query_stats (
 id SERIAL PRIMARY KEY,
 stats_data JSONB NOT NULL,
 computed_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_query_stats_computed_at ON query_stats(computed_at DESC);

COMMENT ON TABLE queries_log IS 'Logs all search queries with timing and results count';
COMMENT ON TABLE query_stats IS 'Cached computed statistics, recomputed every 5 minutes';
`;
