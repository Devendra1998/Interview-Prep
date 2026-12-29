---
topic: Docker Compose, Networks & Healthchecks
category: Deployment & DevOps / 01 - Docker & Containers
type: devops+config
priority: high
related_code: ./docker-compose.yml
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Docker Compose, Networks & Healthchecks

## Key Concepts
- **`depends_on` Trap**: Plain `depends_on: [db]` only waits for container **start**, NOT Postgres readiness! Always pair `healthcheck:` on `db` with **`condition: service_healthy`**.
- **Service Discovery on Bridge Network**: Containers talk via service name (`postgres://db:5432`, `redis://cache:6379`) instead of `localhost` (`localhost` inside a container means THAT container itself!).
- **Named Volumes**: Persist DB data across `docker compose down` / restarts (`pg_data:/var/lib/postgresql/data`).
