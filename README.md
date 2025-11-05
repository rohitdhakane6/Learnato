## Features

- **TypeScript** for end‑to‑end type safety
- **React + Vite** frontend with **TailwindCSS** and **shadcn/ui**
- **Express** API running on **Bun** runtime
- **Better‑Auth** authentication
- **Drizzle ORM** with **PostgreSQL**
- **Turborepo** monorepo

## Environment Variables

Create the following `.env` files before running locally or building Docker images.

> **Note:**  
> These `.env` i add intently

- apps/server/.env

```env
DATABASE_URL=postgresql://neondb_owner:npg_94AdBqcbvsau@ep-blue-union-a1rfqky6-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
BETTER_AUTH_SECRET=nH5f2MCfub7c9ztLvxL3qkr9VA2xDovA
BETTER_AUTH_URL=http://localhost:8080
CORS_ORIGIN=http://localhost:3000
```

- apps/web/.env

```env
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
VITE_SERVER_URL=http://localhost:8080
```

## Project Structure

```
Learnato/
├── apps/
│   ├── web/         # Frontend application (Vite + React)
│   └── server/      # Backend API (Express)
├── packages/
│   ├── auth/        # Authentication configuration & logic
│   └── db/          # Database schema & queries
```

## Available Scripts

- `bun run dev`: Start all applications in development mode
- `bun run build`: Build all applications
- `bun run dev:web`: Start only the web application
- `bun run dev:server`: Start only the server
- `bun run check-types`: Check TypeScript types across all apps
- `bun run db:push`: Push schema changes to database
- `bun run db:studio`: Open database studio UI

## Docker (Frontend + Backend)

Build and run both services:

```bash
docker compose build
docker compose up -d
```

Services:

- Server API: `http://localhost:8080`
- Web app: `http://localhost:3000`

Notes:

- Frontend is built with `VITE_SERVER_URL=http://server:8080` inside Docker so it calls the server service.
- Provide environment variables for the API via `apps/server/.env` (see database config section above).

Stop and clean up:

```bash
docker compose down
```
