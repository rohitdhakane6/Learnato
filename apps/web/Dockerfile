# Web Dockerfile (Vite React -> Nginx)
FROM oven/bun:1.2-alpine AS builder
WORKDIR /app

COPY package.json bun.lock bunfig.toml turbo.json tsconfig.base.json tsconfig.json ./
COPY packages ./packages
COPY apps ./apps

RUN bun install --frozen-lockfile

# Build-time API endpoint for the frontend
ARG VITE_SERVER_URL=http://localhost:8080
ENV VITE_SERVER_URL=${VITE_SERVER_URL}

WORKDIR /app/apps/web
RUN bun run build

FROM nginx:1.27-alpine AS runner
WORKDIR /usr/share/nginx/html
COPY --from=builder /app/apps/web/dist ./

# Default nginx listens on 80; expose for compose mapping
EXPOSE 80

# Healthcheck lightweight
HEALTHCHECK CMD wget -qO- http://localhost/ >/dev/null 2>&1 || exit 1


