---
topic: V8 Engine, JIT & Hidden Classes
category: 06 - Architecture & Internals
type: architecture
priority: high
related_code: ./01-v8-engine-jit-and-hidden-classes.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# V8 Engine, JIT & Hidden Classes

## 1. V8 Execution Pipeline
1. **Parser**: Source -> AST (eager parse for immediate code, lazy pre-parse for deferred functions).
2. **Ignition (Interpreter)**: Converts AST into compact **Bytecode** for fast startup.
3. **Maglev / TurboFan (Optimizing JIT)**: Profiles hot functions & types; compiles into fast machine code.
4. **Deoptimization ("Deopt")**: If an assumption breaks (e.g., `add(a, b)` saw numbers, suddenly receives a string), V8 bails back to Ignition bytecode!

## 2. Hidden Classes (Shapes / Maps) & Inline Caches (IC)
- Objects don't use slow hash lookups by default; V8 attaches an internal **Hidden Class (Shape)** tracking property offsets.
- **Anti-Patterns that break Hidden Classes**:
  1. Adding properties in **different orders** (`{ a, b }` vs `{ b, a }` -> two different Shapes!).
  2. Using **`delete obj.prop`** (forces V8 into slow Dictionary Mode -> prefer `obj.prop = undefined` or `Map` for dynamic keys).
- **Inline Caching (IC)**:
  - **Monomorphic** (1 Shape seen -> fastest direct offset lookup) > **Polymorphic** (2–4 Shapes) > **Megamorphic** (5+ Shapes -> global cache miss).

## 3. V8 Garbage Collector (Orinoco)
- **Generational Hypothesis**: Most objects die young.
- **Young Generation (Nursery)**: Fast Cheney **Scavenger** copying live objects between From-Space and To-Space; survivors promote after ~2 cycles.
- **Old Generation**: Incremental + concurrent **Mark-Sweep-Compact** (minimizes main-thread stop-the-world pauses).
- **WeakRef / FinalizationRegistry**: Observe GC cleanup without keeping objects alive (never rely on deterministic GC timing for critical cleanup!).
