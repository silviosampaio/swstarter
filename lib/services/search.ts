import type { SearchResult } from "@/types/components";

const API_KEY = process.env.NEXT_PUBLIC_API_KEY || "dev-key-12345";

export async function searchByType(
  query: string,
  type: "people" | "movies"
): Promise<SearchResult[]> {
  if (query.length < 2) {
    return [];
  }

  try {
    const endpoint = type === "people" ? "/api/people" : "/api/films";
    const response = await fetch(
      `${endpoint}?search=${encodeURIComponent(query)}`,
      {
        headers: {
          "X-API-Key": API_KEY,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Search failed: ${response.statusText}`);
    }

    const data = await response.json();
    return data.results || [];
  } catch (error) {
    return [];
  }
}
