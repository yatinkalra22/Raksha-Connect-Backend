# Raksha Connect – Backend Service

Real-time, scalable service for aggregating, processing, and delivering critical emergency information to communities during disasters.

## Tech Stack

- Node.js + Express.js
- PostgreSQL via Sequelize ORM
- Redis (optional) for caching
- Swagger/OpenAPI docs
- JWT auth scaffold
- Jest + Supertest for tests

## Folder Structure

- `src/app.js` – Express app configuration
- `src/server.js` – Server bootstrap
- `src/routes/` – Route definitions
- `src/controllers/` – Controllers for business logic
- `src/models/` – Sequelize models
- `src/db/sequelize.js` – DB setup and model registry
- `src/cache/redis.js` – Redis client (optional)
- `src/middleware/` – Error handling, auth
- `src/ingest/` – Placeholders for government, news, social ingestion
- `docs/openapi.yaml` – API docs served at `/docs`
- `tests/` – Jest tests

## Environment Variables

Copy `.env.example` to `.env` and update values.

Key variables:

- `PORT` – default 4000
- `JWT_SECRET` – change for production
- `POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`
- `REDIS_URL` (optional)
- External services placeholders: `ELASTICSEARCH_URL`, `VERTEXAI_*`, API keys

## Setup

1. Install dependencies
2. Create database in Postgres
3. Copy env file and update
4. Start server

### Try it

- Health: `GET /health`
- Docs: visit `/docs`

## API Overview

See Swagger at `/docs` or `docs/openapi.yaml`.

- `POST /api/v1/auth/login` – returns JWT (mock)
- `GET /api/v1/shelters` – filters by `petFriendly`, `medical`, optional lat/lng
- `GET /api/v1/alerts` – by region/type
- `GET /api/v1/evacuation-routes` – by location/incident
- `POST /api/v1/community-report` – submit report (pending)
- `GET /api/v1/search/keyword` and `/semantic` – mocked search endpoints

## Development Notes

- DB schema is minimal; extend with migrations and indexes (consider PostGIS for geospatial)
- Auth is scaffolded; integrate real user management and password hashing
- Search is mocked; wire Elastic + Vertex AI for hybrid search
- Ingestion modules are placeholders; implement schedulers and pipelines

## Testing

Run tests with `npm test`. A sample test for `/health` is included.

## License

MIT – see `LICENSE`.
