# Setup & Deployment

## Quick Start (Local)

```bash
npm install
cp .env.example .env.local
# Edit DATABASE_URL in .env.local

# Docker (recommended)
docker-compose up

# Or local
npm run dev
```

Access: http://localhost:3000

## Prerequisites

- Node.js 18+
- PostgreSQL 12+ (local or Docker)

## Environment Variables

**Development:**

```bash
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/lawnstarter
API_KEY=dev-key-12345
NODE_ENV=development
```

**Production:**

```bash
DATABASE_URL=postgresql://user:pass@host:5432/db
API_KEY=your-secure-key
NODE_ENV=production
```

## Docker

```bash
docker-compose up          # Start
docker-compose up -d       # Detached
docker-compose logs -f     # Logs
docker-compose down        # Stop
```

Includes: PostgreSQL 16 + Next.js app + workers.

## Database Setup

**Automatic** via `instrumentation.ts`:

1. Connect to PostgreSQL
2. Create database if not exists
3. Run migrations
4. Start pg-boss + workers

**Manual reset:**

```bash
psql -U postgres
DROP DATABASE lawnstarter;
CREATE DATABASE lawnstarter;
```

## Production Build

```bash
npm run build
npm start
```

## Scripts

| Command            | Description       |
| ------------------ | ----------------- |
| `npm run dev`      | Dev server        |
| `npm run build`    | Production build  |
| `npm start`        | Production server |
| `npm run test:e2e` | Cypress tests     |

---

## Next Steps

- Understand [Architecture](ARCHITECTURE.md) design patterns
- Review [Tech Stack](TECH_STACK.md) technology decisions
- Check [Roadmap](ROADMAP.md) for future improvements
