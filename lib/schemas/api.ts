import { z } from "zod";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";

// Extend Zod with OpenAPI methods
extendZodWithOpenApi(z);

// Film Schemas
export const FilmSchema = z
  .object({
    uid: z.string().describe("Unique identifier"),
    title: z.string().describe("Film title"),
    url: z.string().url().describe("API URL for this film"),
  })
  .openapi("Film");

export const FilmDetailsSchema = z
  .object({
    uid: z.string().describe("Unique identifier"),
    title: z.string().describe("Film title"),
    episode_id: z.number().describe("Episode number"),
    opening_crawl: z.string().describe("Film opening crawl text"),
    director: z.string().describe("Film director"),
    producer: z.string().describe("Film producer(s)"),
    release_date: z.string().describe("Release date"),
    characters: z.array(z.string()).describe("URLs of people in this film"),
  })
  .openapi("FilmDetails");

// Person Schemas
export const PersonSchema = z
  .object({
    uid: z.string().describe("Unique identifier"),
    name: z.string().describe("Person name"),
    url: z.string().url().describe("API URL for this person"),
  })
  .openapi("Person");

export const PersonDetailsSchema = z
  .object({
    uid: z.string().describe("Unique identifier"),
    name: z.string().describe("Person name"),
    height: z.string().describe("Height in centimeters"),
    mass: z.string().describe("Weight in kilograms"),
    hair_color: z.string().describe("Hair color"),
    skin_color: z.string().describe("Skin color"),
    eye_color: z.string().describe("Eye color"),
    birth_year: z.string().describe("Birth year"),
    gender: z.string().describe("Gender"),
    films: z.array(z.string()).describe("URLs of films this person appears in"),
  })
  .openapi("PersonDetails");

// Stats Schemas
export const StatsSchema = z
  .object({
    topQueries: z
      .array(
        z.object({
          query: z.string(),
          search_type: z.enum(["people", "movies"]),
          count: z.number(),
          percentage: z.number(),
          cached_count: z.number(),
          cached_percentage: z.number(),
        })
      )
      .describe("Top search queries"),
    averageResponseTime: z
      .object({
        people: z.number(),
        movies: z.number(),
        overall: z.number(),
      })
      .describe("Average response times by type"),
    mostPopularHour: z
      .object({
        hour: z.number(),
        count: z.number(),
      })
      .describe("Most popular hour for queries"),
    totalQueriesByType: z
      .object({
        people: z.number(),
        movies: z.number(),
      })
      .describe("Total queries by search type"),
    emptyResultsRate: z
      .object({
        percentage: z.number(),
        count: z.number(),
        total: z.number(),
      })
      .describe("Rate of queries with empty results"),
    lastUpdated: z.string().describe("Last update timestamp"),
  })
  .openapi("Stats");

// Error Schema
export const ErrorSchema = z
  .object({
    error: z.string().describe("Error message"),
  })
  .openapi("Error");

// Query Validation Schemas
export const SearchQuerySchema = z.object({
  search: z.string().min(1, "Search query is required"),
});

export const IdParamSchema = z.object({
  id: z.string().min(1, "ID is required"),
});
