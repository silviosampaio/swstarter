/**
 * Statistics Service Types
 */

export interface QueryStats {
  topQueries: Array<{
    query: string;
    search_type: "people" | "movies";
    count: number;
    percentage: number;
    cached_count: number;
    cached_percentage: number;
  }>;
  averageResponseTime: {
    people: number;
    movies: number;
    overall: number;
  };
  mostPopularHour: {
    hour: number;
    count: number;
  };
  totalQueriesByType: {
    people: number;
    movies: number;
  };
  emptyResultsRate: {
    percentage: number;
    count: number;
    total: number;
  };
  lastUpdated: string;
}
