---
topic: Multi-Stage Dockerfile & Image Optimization
category: Deployment & DevOps / 01 - Docker & Containers
type: devops+config
priority: critical
related_code: ./Dockerfile
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Multi-Stage `Dockerfile` & Image Optimization

## Top Docker Interview Points
1. **Why Multi-Stage Builds?** Stage 1 (`builder`) installs `devDependencies`, compiles TypeScript/Next.js; Stage 2 (`runner`) copies **ONLY** compiled `dist/` + production deps -> shrinks image from `~1 GB` down to `~150 MB` and shrinks CVE attack surface!
2. **Layer Caching Order**: Copy `package.json` & lockfile **BEFORE** `COPY . .` so `npm ci` / `pnpm install --frozen-lockfile` stays cached when only source code changes!
3. **`.dockerignore`**: Always exclude `node_modules`, `.git`, `.env`, `.next` so context upload stays fast and secrets aren't leaked into layers.
4. **Non-Root Security**: Never run production containers as `root` -> switch to **`USER node`**!
5. **`CMD ["node", "server.js"]` (Exec form) vs `CMD node server.js` (Shell form)**: Always use JSON exec form so `node` becomes **PID 1** and receives `SIGTERM` directly for graceful shutdown!
