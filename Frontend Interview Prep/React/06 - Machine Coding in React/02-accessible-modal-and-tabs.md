---
topic: Accessible Modal & Tabs Components
category: React / 06 - Machine Coding in React
type: machine-coding
priority: high
related_code: ./02-accessible-modal-and-tabs.jsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Accessible Modal & Tabs Components

## Key Interview Checklist
- **Modal**: `Escape` key handler via `useEffect`, restore focus to `document.activeElement` captured before opening, `role="dialog"`, `aria-modal="true"`, backdrop click check (`e.target === e.currentTarget`).
- **Tabs**: `useId()` connects `aria-controls` / `aria-labelledby` cleanly without hardcoding DOM IDs that collide if rendered twice on the page!
