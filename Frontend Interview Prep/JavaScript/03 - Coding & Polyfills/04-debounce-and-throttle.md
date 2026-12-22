---
topic: Rate Limiting (debounce & throttle)
category: 03 - Coding & Polyfills
type: coding
priority: critical
related_code: ./04-debounce-and-throttle.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# `debounce` & `throttle`

## Comparison

| Feature | `debounce(fn, delay)` | `throttle(fn, interval)` |
| --- | --- | --- |
| **When it fires** | After `delay` ms of **inactivity** (no new calls) | At most **once every `interval` ms** while events keep firing |
| **Timer reset?** | Yes — every new call resets the timer | No — enforces a fixed cadence / cooldown |
| **Classic use cases** | Search/typeahead input, window resize end, form validation | Scroll listener, mousemove, button spam prevention, infinite scroll |

## Must-Have Implementation Details

1. **Preserve `this` and `args`**: Capture `const ctx = this;` (or arrow inside `setTimeout`) and call `fn.apply(this, args)`.
2. **Debounce extras**:
   - `.cancel()` method (`clearTimeout(timer)`).
   - Optional `{ leading: true }` mode (fires immediately on first call, then waits for silence).
3. **Throttle trailing edge**:
   - Leading-only throttle drops the final call if it occurs during cooldown. Saving `lastArgs` / `lastThis` and scheduling a trailing timer ensures the final state is never lost!
