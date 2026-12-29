---
topic: Toast Queue, Modal & Tabs Widgets
category: 05 - Machine Coding
type: machine-coding
priority: high
related_code: ./03-toast-modal-and-tabs-widgets.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Toast Queue, Modal & Tabs Widgets

## 1. Accessible Modal / Dialog Checklist
- Render inside a **Portal** (`document.body`) so parent `overflow: hidden` or stacking contexts (`z-index`) don't clip it.
- Attributes: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`.
- **Focus Management**: Save `previousActiveElement` on open -> move focus inside modal -> **trap `Tab` / `Shift+Tab`** between first and last focusable elements -> restore focus to trigger button on close!
- Close on `Escape` and backdrop click (`e.target === backdrop`).

## 2. Toast Notification Queue
- Maintain `visible` list (capped at `maxVisible`, e.g. 3) + `pending` overflow queue.
- Each toast has an auto-dismiss timer that **pauses on hover/focus** (`remainingMs` tracked carefully!) and cleans up `clearTimeout` on manual dismiss.
- Use `aria-live="polite"` (or `"assertive"` for critical errors) so screen readers announce toasts without stealing focus.

## 3. Tabs Widget (WAI-ARIA Roving Tabindex)
- Container: `role="tablist"`; Buttons: `role="tab"`, `aria-selected`, `aria-controls`; Panels: `role="tabpanel"`, `aria-labelledby`.
- Only the active tab has `tabIndex={0}` (`-1` on others); `ArrowLeft`/`ArrowRight` moves focus & activates tab cleanly (`Home`/`End` jump to ends).
