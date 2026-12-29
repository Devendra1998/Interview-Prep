---
topic: Nested Comments & Undo/Redo State
category: 05 - Machine Coding
type: machine-coding
priority: high
related_code: ./04-nested-comments-and-undo-redo-state.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Nested Comments & Undo/Redo State

## 1. Normalized Store vs Deep Recursive Trees
- **Deeply Nested Array** (`comment.replies: [...]`): Editing/deleting a comment 6 levels deep requires $O(N)$ recursive cloning along the path.
- **Normalized Store** (`byId: Record<Id, Comment>`, `rootIds: Id[]`):
  - Every comment stores `parentId` and `childrenIds: Id[]`.
  - Editing a comment text is **$O(1)$**!
  - Deleting a comment recursively removes its `childrenIds` from `byId` cleanly and unlinks from parent's `childrenIds`.
- **UI Indentation Guard**: Cap visual left indentation after `maxDepth` (e.g. level 5) or show a `"Continue this thread ->"` button so mobile screens don't crush text into 1 word per line!

## 2. Undo / Redo History Stack
- Keep `{ past: [], present, future: [] }`.
- **`set(next)`**: Push `present` to `past`, update `present = next`, **clear `future = []`** (new timeline invalidates old redo history!), and cap `past.length <= maxHistory` to avoid memory leaks.
- **`undo()`**: Pop `past` -> `present`, unshift old `present` onto `future`.
- **`redo()`**: Shift `future` -> `present`, push old `present` onto `past`.
