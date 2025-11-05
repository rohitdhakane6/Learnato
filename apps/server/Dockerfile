# Server Dockerfile (Express + Bun)
FROM oven/bun:1.2-alpine AS base
WORKDIR /app

# Copy monorepo files first (better layer caching)
COPY package.json bun.lock bunfig.toml turbo.json tsconfig.base.json tsconfig.json ./
COPY packages ./packages
COPY apps ./apps

# Install deps (workspace-aware)
RUN bun install --frozen-lockfile

# Build all (ensures internal workspaces are compiled for runtime)
RUN bun run build

ENV NODE_ENV=production
ENV PORT=8080
EXPOSE 8080

# Run the built server bundle
CMD ["bun", "apps/server/dist/index.js"]


