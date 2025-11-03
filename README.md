# SWStarter

Star Wars search application with intelligent caching, event-driven analytics, and automatic documentation (OpenAPI).

## Overview

SWAPI.tech proxy with cache layers, security, analytics, and auto-documentation. Demonstrates modern full-stack architecture with Next.js 14 App Router.

## Features

- **SSG + ISR**: Static generation with 24h revalidation (SEO + performance)
- **Event-Driven Analytics**: Queue system (pg-boss) tracking usage patterns
- **API Security**: Rate limiting (100 req/min) + API key auth
- **Auto Documentation**: OpenAPI 3.0 generated from Zod schemas (Scalar UI)
- **Multi-Layer Cache**: Browser → Next.js → ISR (cache hit ~10ms)
- **Docker Ready**: Docker Compose with PostgreSQL + healthchecks

## Tech Stack

| Layer      | Technology                 |
| ---------- | -------------------------- |
| Framework  | Next.js 14 App Router      |
| Language   | TypeScript                 |
| Styling    | Styled Components          |
| Database   | PostgreSQL + postgres.js   |
| Queue      | pg-boss (PostgreSQL-based) |
| Rate Limit | rate-limiter-flexible      |
| API Docs   | Zod + OpenAPI + Scalar     |
| Testing    | Cypress (E2E)              |
| Deploy     | Docker + Docker Compose    |

## Quick Start

```bash
npm install
cp .env.example .env.local
docker-compose up
```

Access:

- **App:** http://localhost:3000
- **API Docs:** http://localhost:3000/api-docs

Detailed docs: [Setup Guide](docs/SETUP.md)

## Documentation

### Core

- **[Architecture](docs/ARCHITECTURE.md)** - System design, components, patterns
- **[Tech Stack](docs/TECH_STACK.md)** - Technology choices + trade-offs

### Planning

- **[Setup & Deployment](docs/SETUP.md)** - Installation + production deploy
- **[Roadmap](docs/ROADMAP.md)** - Limitations + future improvements

## Project Structure

```
├── app/
│   ├── api/              # API routes + middleware
│   ├── movies/[id]/      # Movie pages (SSG + ISR)
│   └── people/[id]/      # Person pages (SSG + ISR)
├── components/
│   ├── atoms/            # Primitives (Button, Input)
│   ├── molecules/        # Combinations (FilmsList)
│   ├── organisms/        # Sections (SearchForm)
│   ├── templates/        # Layouts
│   └── pages/            # Full pages
├── lib/
│   ├── db/               # Database schema + migrations
│   ├── queue/            # pg-boss setup
│   ├── services/         # Business logic
│   └── workers/          # Background workers
└── docs/                 # Technical documentation
```

## API Endpoints

All require `X-API-Key` header (dev: `dev-key-12345`).

```
GET  /api/people?search={query}
GET  /api/people/{id}
GET  /api/films?search={query}
GET  /api/films/{id}
GET  /api/stats
GET  /api/openapi
```

Interactive docs: `/api-docs`

## Testing

```bash
npm run test:e2e        # Run Cypress tests
npm run test:e2e:open   # Cypress UI
```

## Architecture Highlights

**Cache Strategy (3 layers):**

- Browser cache (24h)
- Next.js fetch cache (24h)
- ISR (static pages, background revalidation)

**Event-Driven Analytics:**
API → Logger → PostgreSQL → Cron (5min) → Queue → Worker → Stats Cache

**Atomic Design:**
atoms → molecules → organisms → templates → pages

## Performance

- Page load (ISR): <100ms
- API cached: <10ms
- Bundle size: ~95KB (3-4x smaller than average)
- Lighthouse: 95+ target

## License

Educational project.

---

## Next Steps

- Read [Architecture](docs/ARCHITECTURE.md) to understand system design
- Check [Tech Stack](docs/TECH_STACK.md) for technology decisions
- Follow [Setup Guide](docs/SETUP.md) to start developing
- Review [Roadmap](docs/ROADMAP.md) for future improvements
