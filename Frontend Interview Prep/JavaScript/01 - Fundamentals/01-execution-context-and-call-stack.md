---
topic: Execution Context & Call Stack
category: 01 - Fundamentals
type: theory
priority: critical
status: studied
confidence: 3
last_modified_by: Modified by Laptop
last_practiced: 2026-12-18
---

# Execution Context & Call Stack

## Core Concept

An **Execution Context (EC)** is the abstract environment in which JavaScript code is evaluated and executed. JavaScript executes code inside a single-threaded **Call Stack** (LIFO: Last-In, First-Out).

## Types of Execution Context

1. **Global Execution Context (GEC)**: Created once when the script starts. Creates the global object (`window` in browsers, `global` in Node) and sets `this` (global object in non-strict mode, `undefined` in ESM/strict functions).
2. **Function Execution Context (FEC)**: Created whenever a function is **invoked** (not when defined).
3. **Eval Execution Context**: Created inside `eval()` (avoid in production).

## Two Phases of Execution Context

| Phase | What Happens |
| --- | --- |
| **1. Creation (Memory) Phase** | Allocates memory for variables (`var` -> `undefined`, `let`/`const` -> uninitialized in TDZ), stores function declarations in full, establishes `outer` lexical reference, and determines `this`. |
| **2. Execution Phase** | Runs code line by line, assigns values to variables, invokes functions (pushing new FECs onto the Call Stack). |

## Components of an Execution Context

- **Variable Environment (VE)**: Holds `var` declarations and function declarations.
- **Lexical Environment (LE)**: Holds `let`, `const`, block-scoped bindings, plus a reference to the **Outer Environment** (forming the Scope Chain).
- **`this` Binding**: Determined by how the function is called.

## Call Stack

- Synchronous LIFO stack tracking active execution contexts.
- GEC is pushed at the bottom.
- Every function call pushes a new FEC; `return` pops it off.
- **Stack Overflow**: Occurs when recursion has no reachable base case, exceeding maximum stack frames.

## Common Interview Questions

1. **What happens before the first line of a JS file executes?**
   - The GEC is created and its Creation Phase allocates memory for hoisted declarations before any statement runs.
2. **Difference between Variable Environment and Lexical Environment?**
   - Both are environment records with an outer reference, but `var` declarations live in the Variable Environment (function/global scoped), whereas `let`/`const` live in the Lexical Environment (block scoped).
3. **Why is JavaScript called single-threaded?**
   - It has one Call Stack, so only one synchronous frame executes at a time (async tasks are offloaded to host/runtime APIs and queued via the Event Loop).

## Practice Notes (`2026-12-18` — Mock Round: 3.5/5)

- **Creation Phase**: Never assigns variable values (`var` -> `undefined`, `let`/`const` -> TDZ); values are assigned only during the Execution Phase.
- **Lexical Scoping**: A function's `outer` lexical environment reference is bound at **definition time** (where it is written), whereas `this` is bound at **call time**.
- **Hoisting Precedence**: Function declarations take precedence over `var` declarations during Creation Phase (`typeof fn` is `"function"` before assignment).
- **Redeclaration Rule**: `let`/`const` + `function` with the same name in the same scope throws a **parse-time `SyntaxError`**.
- **`typeof` on Functions**: A function expression assigned to a variable has `typeof fn === "function"` (not `"object"`).
- **Sync `try/catch` vs Async Callbacks**: `try/catch` only catches errors thrown synchronously while its frame is on the Call Stack; errors inside `setTimeout` run on a fresh Call Stack and must be caught inside the callback.
