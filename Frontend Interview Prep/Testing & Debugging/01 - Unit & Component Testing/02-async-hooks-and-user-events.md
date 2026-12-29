---
topic: Async Testing, Fake Timers & userEvent
category: Testing & Debugging / 01 - Unit & Component Testing
type: testing+coding
priority: high
related_code: ./02-async-hooks-and-user-events.test.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Async Testing, Fake Timers & `userEvent`

## Key Best Practices
- **`userEvent.setup()` vs `fireEvent`**: `userEvent` simulates full browser event sequences (`pointerDown -> focus -> click -> keyDown -> keyUp`); `fireEvent` dispatches one synthetic event!
- **Fake Timers (`vi.useFakeTimers()` / `jest.useFakeTimers()` / `node:test` `t.mock.timers`)**: Test debounced inputs (`300ms`) deterministically in 1ms instead of flaky `sleep(350)`!
- **Watch Out for Fake Timers + `userEvent` Deadlock**: Configure `userEvent.setup({ advanceTimers: vi.advanceTimersByTime })` so internal typing delays don't hang when timers are mocked!
