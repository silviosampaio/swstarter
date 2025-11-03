import {
  OpenAPIRegistry,
  OpenApiGeneratorV3,
} from "@asteasolutions/zod-to-openapi";
import { z } from "zod";
import {
  FilmSchema,
  PersonSchema,
  FilmDetailsSchema,
  PersonDetailsSchema,
  StatsSchema,
  ErrorSchema,
} from "../schemas/api";

// Create registry
export const registry = new OpenAPIRegistry();

// Register schemas
registry.register("Film", FilmSchema);
registry.register("Person", PersonSchema);
registry.register("FilmDetails", FilmDetailsSchema);
registry.register("PersonDetails", PersonDetailsSchema);
registry.register("Stats", StatsSchema);
registry.register("Error", ErrorSchema);

// Register security scheme
registry.registerComponent("securitySchemes", "ApiKeyAuth", {
  type: "apiKey",
  in: "header",
  name: "X-API-Key",
  description:
    "REQUIRED - API Key for authentication. Default value: dev-key-12345",
});

// Register GET /api/films endpoint
registry.registerPath({
  method: "get",
  path: "/api/films",
  tags: ["Films"],
  summary: "Search films",
  description:
    "Search for Star Wars films by title. Returns cached results when available.",
  security: [{ ApiKeyAuth: [] }],
  request: {
    query: z.object({
      search: z
        .string()
        .describe("Search term to filter films by title")
        .openapi({ example: "Empire" }),
    }),
  },
  responses: {
    200: {
      description: "List of films matching the search criteria",
      content: {
        "application/json": {
          schema: z.object({
            results: z.array(FilmSchema),
          }),
        },
      },
    },
    400: {
      description: "Bad request - search query is required",
      content: {
        "application/json": {
          schema: ErrorSchema,
        },
      },
    },
    500: {
      description: "Internal server error",
      content: {
        "application/json": {
          schema: ErrorSchema,
        },
      },
    },
  },
});

// Register GET /api/films/{id} endpoint
registry.registerPath({
  method: "get",
  path: "/api/films/{id}",
  tags: ["Films"],
  summary: "Get film details",
  description: "Get detailed information about a specific Star Wars film by ID",
  security: [{ ApiKeyAuth: [] }],
  request: {
    params: z.object({
      id: z.string().describe("Film ID (1-6)").openapi({ example: "1" }),
    }),
  },
  responses: {
    200: {
      description: "Film details",
      content: {
        "application/json": {
          schema: z.object({
            film: z.object({
              uid: z.string(),
              properties: FilmDetailsSchema,
            }),
          }),
        },
      },
    },
    500: {
      description: "Failed to fetch film",
      content: {
        "application/json": {
          schema: ErrorSchema,
        },
      },
    },
  },
});

// Register GET /api/people endpoint
registry.registerPath({
  method: "get",
  path: "/api/people",
  tags: ["People"],
  summary: "Search people",
  description:
    "Search for Star Wars people by name. Returns cached results when available.",
  security: [{ ApiKeyAuth: [] }],
  request: {
    query: z.object({
      search: z
        .string()
        .describe("Search term to filter people by name")
        .openapi({ example: "Luke" }),
    }),
  },
  responses: {
    200: {
      description: "List of people matching the search criteria",
      content: {
        "application/json": {
          schema: z.object({
            results: z.array(PersonSchema),
          }),
        },
      },
    },
    400: {
      description: "Bad request - search query is required",
      content: {
        "application/json": {
          schema: ErrorSchema,
        },
      },
    },
    500: {
      description: "Internal server error",
      content: {
        "application/json": {
          schema: ErrorSchema,
        },
      },
    },
  },
});

// Register GET /api/people/{id} endpoint
registry.registerPath({
  method: "get",
  path: "/api/people/{id}",
  tags: ["People"],
  summary: "Get person details",
  description:
    "Get detailed information about a specific Star Wars person by ID",
  security: [{ ApiKeyAuth: [] }],
  request: {
    params: z.object({
      id: z.string().describe("Person ID").openapi({ example: "1" }),
    }),
  },
  responses: {
    200: {
      description: "Person details",
      content: {
        "application/json": {
          schema: z.object({
            person: z.object({
              uid: z.string(),
              properties: PersonDetailsSchema,
            }),
          }),
        },
      },
    },
    500: {
      description: "Failed to fetch person",
      content: {
        "application/json": {
          schema: ErrorSchema,
        },
      },
    },
  },
});

// Register GET /api/stats endpoint
registry.registerPath({
  method: "get",
  path: "/api/stats",
  tags: ["Stats"],
  summary: "Get API statistics",
  description:
    "Get comprehensive statistics about API usage, including request counts and most accessed resources",
  security: [{ ApiKeyAuth: [] }],
  responses: {
    200: {
      description: "API usage statistics",
      content: {
        "application/json": {
          schema: StatsSchema,
        },
      },
    },
    404: {
      description: "No statistics available yet",
      content: {
        "application/json": {
          schema: ErrorSchema,
        },
      },
    },
    500: {
      description: "Failed to fetch statistics",
      content: {
        "application/json": {
          schema: ErrorSchema,
        },
      },
    },
  },
});

// Generate OpenAPI document
const generator = new OpenApiGeneratorV3(registry.definitions);

export const openApiDocument = generator.generateDocument({
  openapi: "3.0.0",
  info: {
    title: "SWStarter API",
    version: "1.0.0",
    description:
      "Star Wars API wrapper with caching, queue processing, and analytics. Auto-generated from Zod schemas.",
    contact: {
      name: "API Support",
    },
  },
  servers: [
    {
      url: process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
      description: "Application server",
    },
  ],
  tags: [
    { name: "Films", description: "Star Wars films endpoints" },
    { name: "People", description: "Star Wars people endpoints" },
    { name: "Stats", description: "API usage statistics" },
  ],
});
