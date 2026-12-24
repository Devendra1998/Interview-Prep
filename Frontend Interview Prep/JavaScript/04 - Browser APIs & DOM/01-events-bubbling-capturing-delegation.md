---
topic: Events: Bubbling, Capturing & Delegation
category: 04 - Browser APIs & DOM
type: concept+coding
priority: critical
related_code: ./01-events-bubbling-capturing-delegation.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Events: Bubbling, Capturing & Delegation

## 1. The 3 Phases of DOM Event Propagation
1. **Capturing Phase (`CAPTURING_PHASE = 1`)**: Travels top-down `window -> document -> html -> ... -> parent` towards the target (`addEventListener(type, fn, { capture: true })` or `true`).
2. **Target Phase (`AT_TARGET = 2`)**: Listeners on `event.target` itself fire **in registration order** (regardless of `capture: true/false` in modern browsers!).
3. **Bubbling Phase (`BUBBLING_PHASE = 3`)**: Travels bottom-up `parent -> ... -> document -> window` (default `{ capture: false }`).

## 2. Stopping Propagation vs Default Behavior
- `event.stopPropagation()`: Stops the event from moving to the **next node** in the propagation path, **but** other listeners already registered on the **same element** still run!
- `event.stopImmediatePropagation()`: Stops propagation **AND** prevents any remaining listeners on the **same element** from firing.
- `event.preventDefault()`: Cancels browser default behavior (e.g. form submit, link navigation, checkbox toggle) **without** stopping propagation! Throws/warns and does nothing if `{ passive: true }` or `event.cancelable === false`.

## 3. `event.target` vs `event.currentTarget` & Event Delegation
- **`event.target`**: The deepest element that actually triggered the event.
- **`event.currentTarget`** (`this` in non-arrow listeners): The element whose listener is currently executing (always `null` asynchronously after dispatch finishes!).
- **Event Delegation**: Attach one listener on a stable ancestor instead of `N` listeners on dynamic children -> lower memory, works automatically for dynamically added items. Use `event.target.closest(selector)` and verify `container.contains(match)` so clicks on nested icons inside a `<button>` still match cleanly!

## 4. Non-Bubbling Events & Useful Listener Options
- **Do NOT bubble**: `focus`, `blur`, `mouseenter`, `mouseleave`, `load`, `scroll` (on elements).
  - **Alternatives that DO bubble**: `focusin`, `focusout`, `mouseover`, `mouseout` — or listen during **capturing phase** (`{ capture: true }`) on the parent!
- **Options**:
  - `{ once: true }`: Auto-removes listener after firing once.
  - `{ passive: true }`: Promises browser you won't call `preventDefault()`, unlocking smooth 60fps scroll/touch without waiting for JS.
  - `{ signal: controller.signal }`: Cleanly detach many listeners at once via `controller.abort()`.
