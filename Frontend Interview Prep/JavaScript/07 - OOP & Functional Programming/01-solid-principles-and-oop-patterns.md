---
topic: SOLID Principles & OOP Patterns
category: 07 - OOP & Functional Programming
type: design+coding
priority: high
related_code: ./01-solid-principles-and-oop-patterns.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# SOLID Principles & OOP Patterns in JavaScript

## 1. Modern JS Class Encapsulation
- `#privateField` provides **hard runtime privacy** (syntax error if accessed outside the class; not visible via `Object.keys` or `Reflect.ownKeys`!).
- Remember: `class` is syntactic sugar over Prototype Delegation, though classes run strictly, require `new`, and methods are non-enumerable.

## 2. Composition Over Inheritance (Why & When)
- Deep `extends` trees suffer from the **Fragile Base Class** problem and the **Gorilla/Banana problem** (you wanted a banana, got a gorilla holding the banana + entire jungle).
- Prefer small composable capability factories (`withLogging`, `withTimestamps`) or Dependency Injection!

## 3. SOLID Summary for Frontend / JS
- **S (Single Responsibility)**: Separate API fetching, state logic, and UI rendering.
- **O (Open/Closed)**: Open for extension via Strategy maps/plugins, closed for modifying core `if/else` chains.
- **L (Liskov Substitution)**: Subtypes must honor parent contracts (e.g., don't make a `ReadOnlyStorage` throw unexpectedly on `.set()` if callers expect `Storage`).
- **I (Interface Segregation)**: Don't force components/modules to depend on huge props/configs they don't use.
- **D (Dependency Inversion)**: Inject `fetcher` / `clock` / `storage` abstractions instead of hardcoding `window.fetch` or `localStorage` so code stays easily testable!
