# Topic: Production Multi-Stage Node.js Dockerfile (Small Size, Cached Deps, Non-Root, PID 1)

# --- Stage 1: Build ---
FROM node:24-alpine AS builder
WORKDIR /app

# Copy lockfiles first for optimal Docker layer caching
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build && npm prune --omit=dev

# --- Stage 2: Minimal Production Runtime ---
FROM node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

# Copy only production dependencies and compiled artifacts
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/dist ./dist
COPY --from=builder --chown=node:node /app/package.json ./package.json

USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/healthz || exit 1

# Exec form ensures node runs as PID 1 and receives SIGTERM directly
CMD ["node", "dist/server.js"]
