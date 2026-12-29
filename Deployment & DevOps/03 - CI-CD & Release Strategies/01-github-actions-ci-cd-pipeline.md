---
topic: GitHub Actions CI/CD, Caching & OIDC Secrets
category: Deployment & DevOps / 03 - CI-CD & Release Strategies
type: ci-cd+config
priority: high
related_code: ./deploy.yml
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# GitHub Actions CI/CD, Caching & OIDC Secrets

## Key CI/CD Interview Practices
- **Immutable Artifacts**: Build & tag once (`sha-a1b2c3d`) -> promote the **exact same Docker digest** from Staging -> Prod (never `npm run build` differently per environment if env config can be injected at runtime!).
- **OIDC Federation over Long-Lived Keys**: Instead of storing permanent `AWS_SECRET_ACCESS_KEY`, mint short-lived tokens via GitHub OIDC (`id-token: write`).
- **`concurrency` Cancel-in-Progress**: Cancel stale PR test runs automatically on new push to save CI minutes!
- **DB Migrations Order**: Always run **backward-compatible ("expand-and-contract") migrations** BEFORE deploying new app code so old pods keep running smoothly during rollout!
