# Architecture Overview

Full-stack system with Next.js 14 App Router, PostgreSQL, and event-driven architecture for analytics.

## Main Stack

- **Framework:** Next.js 14 App Router (SSR + ISR)
- **Database:** PostgreSQL 16 + postgres.js
- **Queue:** pg-boss (PostgreSQL-based)
- **Styling:** Styled Components
- **Testing:** Cypress (E2E)

## Architectural Decisions

### Next.js App Router

Chosen for Server Components support (less JS on client) and native ISR. Detail pages (`/people/[id]`, `/movies/[id]`) are SSG with 24h revalidation.

### Server vs Client Components

**Server (default):**

- Detail pages
- Static layouts
- Data fetching

**Client (`'use client'`):**

- Forms with state
- Interactions (onClick, onChange)
- Browser APIs

### API Routes as Backend

All routes in `/api/*` work as backend:

- `/api/people` - Search people
- `/api/films` - Search films
- `/api/stats` - Statistics (cache)

Middleware validates API key and rate limit before processing.

## Component Structure (Atomic Design)

```
components/
├── atoms/       → Button, Input, Card (primitives)
├── molecules/   → FilmsList, PeopleList (simple combinations)
├── organisms/   → SearchForm, Header (complex sections)
├── templates/   → AppTemplate, LoadingSkeleton (layouts)
└── pages/       → SearchPage, PersonDetailsPage (complete pages)
```

**Advantage:** Scalability and reuse. Atoms don't depend on molecules, molecules don't depend on organisms.

## Services Layer

Business logic isolated in services (not in API routes):

```typescript
// lib/services/search.ts
export async function searchPeople(query: string) {
  return await fetchFromSWAPI("/people", { search: query });
}

// app/api/people/route.ts - routing only
export async function GET(request: Request) {
  const results = await searchPeople(query);
  return Response.json(results);
}
```

## Cache Strategy (3 Layers)

1. **Browser Cache:** Cache-Control headers (24h)
2. **Next.js Fetch Cache:** `revalidate: 86400` (24h)
3. **ISR:** Static pages regenerate in background

Result: Cold start ~300ms, cache hit ~10ms.

## Database Schema

```sql
-- Query logs
queries_log (query_text, search_type, response_time_ms, results_count, created_at)

-- Computed stats (JSONB cache)
query_stats (stats_data, computed_at)

-- pg-boss (auto-generated)
pgboss.* (20+ tables managed automatically)
```

Indexes on `search_type`, `created_at`, `query_text` for performance.

## Event-Driven Analytics

Flow: API → Logger → PostgreSQL → Cron (5min) → Queue → Worker → Stats Cache

- Logger inserts into `queries_log` (async, doesn't block response)
- Cron schedules job every 5 minutes
- Worker recomputes statistics
- Cache in `query_stats` (JSONB)
- `/api/stats` reads from cache (~2ms)

## Security Pipeline

Request → Middleware:

1. Validate `X-API-Key` header (401 if invalid)
2. Rate limit check (429 if exceeded)
3. Process request

Rate limit: 100 req/min per `IP:API_KEY`.

## Deployment

Docker Compose with 2 containers:

- **postgres:** PostgreSQL 16 Alpine with healthcheck
- **app:** Next.js + workers (depends on postgres healthy)

## Initialization Hook

`instrumentation.ts` runs on startup:

1. Connect to database
2. Create database if doesn't exist
3. Run migrations
4. Start pg-boss
5. Start workers
6. Schedule cron jobs

---

## Next Steps

- Review [Tech Stack](TECH_STACK.md) for technology trade-offs
- Check [Roadmap](ROADMAP.md) for scaling strategies
- Read [Setup Guide](SETUP.md) for deployment instructions
