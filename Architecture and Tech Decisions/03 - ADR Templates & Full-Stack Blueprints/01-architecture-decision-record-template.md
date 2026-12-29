---
topic: Architecture Decision Record (ADR) Template
category: Architecture and Tech Decisions / 03 - ADR Templates & Full-Stack Blueprints
type: template
priority: high
related_code: ./01-adr-template-example.md
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Architecture Decision Record (ADR) Template

Use this exact 5-section format in interviews & team RFCs to document **why** a tech decision was chosen:

```markdown
# ADR-NNN: <Short Title of Decision>
- **Status**: Proposed | Accepted | Deprecated | Superseded by ADR-XXX
- **Date**: YYYY-MM-DD

## 1. Context & Constraints
What problem are we solving? (Traffic scale, latency SLA, team expertise, budget, SEO, consistency needs.)

## 2. Options Considered
- **Option A**: ... (Pros / Cons)
- **Option B**: ... (Pros / Cons)

## 3. Decision
What did we pick and WHY does it win under the current constraints?

## 4. Trade-offs & Mitigations
What downside did we accept intentionally, and how do we mitigate or revisit it later?
```
