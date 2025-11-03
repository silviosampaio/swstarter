# Tech Stack

Technical decisions, justifications, and trade-offs.

## Next.js 14 App Router

**Why:** Server Components reduce JS bundle. ISR provides static + fresh. API routes = backend in same repo.

**Alternatives discarded:** Page Router (legacy), Remix (smaller ecosystem), Vite+React (no built-in SSR).

## TypeScript

**Why:** End-to-end type safety. Fewer runtime bugs.

## Styled Components

**Why:** Co-location (styles + component), type-safe props, theming ready.

## PostgreSQL + postgres.js

**Why:** ACID, JSONB, 7KB driver. No ORM = full SQL control for complex queries (stats).

**Trade-off:** No type-safe queries, manual migrations.

**Trigger for ORM:** Schema >10 tables or team >3 devs → evaluate Drizzle.

**Performance Indexes:**

```sql
CREATE INDEX idx_queries_log_search_type ON queries_log(search_type);
CREATE INDEX idx_queries_log_created_at ON queries_log(created_at DESC);
CREATE INDEX idx_queries_log_query_text ON queries_log(query_text);
```

## pg-boss (Queue)

**Why:** Uses PostgreSQL (zero additional infra). Throughput: ~5k jobs/min. Current load: 12 jobs/hour.

**Trade-off:** ~100x slower than Redis, but sufficient for current scale.

**Trigger for BullMQ:** Jobs/min >10k or latency P95 >100ms.

## rate-limiter-flexible (In-Memory)

**Why:** Zero dependencies. Fast for single instance.

**Trade-off:** Doesn't share between instances. Each server has its own counter.

**Trigger for Redis:** Multi-instance deploy.

## Zod + OpenAPI + Scalar

**Why:** Single schema for validation + docs. Always synchronized.

**Trade-off:** Verbose schemas, but zero docs maintenance.

## Cypress

**Why:** E2E testing with real browser. High confidence.

**Trade-off:** Slow vs unit tests. Missing: unit/integration tests.

## Docker

**Why:** Environment consistency. Simplifies onboarding.

**Trade-off:** Learning overhead, but eliminates "works on my machine".

---

## Cache Strategy (3 Layers)

**Layer 1: Browser Cache** - Cache-Control headers (24h)

**Layer 2: Next.js Fetch Cache** - `fetch(url, { next: { revalidate: 86400 } })`

**Layer 3: ISR** - Static pages, background revalidation

**Performance:**

- Cold start: 300ms
- Cache hit: 10ms (31x faster)

---

## Performance Benchmarks

| Endpoint            | Cold  | Cached | Gain |
| ------------------- | ----- | ------ | ---- |
| GET /api/people     | 250ms | 5ms    | 50x  |
| GET /api/stats      | 80ms  | 2ms    | 40x  |
| Page load (ISR)     | 300ms | 10ms   | 31x  |

**Bundle:** ~95KB (3-4x smaller than average)

**Core Web Vitals:**

- LCP: ~1.2s (target <2.5s)
- FID: ~50ms (target <100ms)
- CLS: ~0.02 (target <0.1)

---

## When to Reconsider

| Tech         | Trigger        | Migration      |
| ------------ | -------------- | -------------- |
| pg-boss      | >10k jobs/min  | BullMQ + Redis |
| Rate limiter | Multi-instance | Redis backend  |
| No ORM       | >10 tables     | Drizzle ORM    |

---

## Next Steps

- Read [Architecture](ARCHITECTURE.md) to see how these technologies integrate
- Check [Roadmap](ROADMAP.md) for planned technology migrations
- Review [Setup Guide](SETUP.md) for environment configuration
