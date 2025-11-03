# Roadmap

## Current Limitations & Solutions

### 1. Single-Instance Architecture

**Problem:** In-memory rate limiter doesn't share state across servers.

**Trigger:** Multi-instance deploy

**Solution:**

- Migrate to Redis-backed rate limiter
- Shared state across all instances
- Persistent counters

### 2. pg-boss Throughput

**Problem:** Max ~5k jobs/min. Current: 12 jobs/hour.

**Trigger:** >10k jobs/min OR latency P95 >100ms

**Solution:**

- Migrate to BullMQ + Redis
- 100x faster throughput
- Sub-10ms latency

### 3. Static API Key

**Problem:** Single shared key, no per-user tracking.

**Trigger:** Multiple external users OR per-user quotas needed

**Solution:**

- Implement JWT authentication
- Per-user tokens and permissions
- Granular rate limiting

### 4. No ORM

**Problem:** SQL not type-safe, manual migrations.

**Trigger:** Schema >10 tables OR team >3 devs

**Solution:**

- Adopt Drizzle ORM
- Type-safe queries
- Automatic migrations

### 5. Stats Query Performance

**Problem:** Recomputing stats takes 500-2000ms.

**Trigger:** queries_log >10M rows OR stats queries >2s

**Solution:**

- Implement materialized views
- Precompute heavy aggregations
- Refresh every 5min via cron
- Query time: 500ms → 1ms

---

## Next Steps

- Review [Tech Stack](TECH_STACK.md) to understand current technology limitations
- Check [Architecture](ARCHITECTURE.md) for system design context
- Read [Setup Guide](SETUP.md) for development environment
