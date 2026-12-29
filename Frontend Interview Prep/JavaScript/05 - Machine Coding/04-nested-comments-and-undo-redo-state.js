/**
 * Topic: Normalized Comment Tree Store & Bounded Undo/Redo History
 * Run: node 04-nested-comments-and-undo-redo-state.js
 */
"use strict";

class CommentStore {
  constructor() {
    this.byId = new Map();
    this.rootIds = [];
    this.seq = 1;
  }

  add(text, parentId = null) {
    const id = `c${this.seq++}`;
    this.byId.set(id, { id, text, parentId, childrenIds: [] });
    if (parentId === null) this.rootIds.push(id);
    else this.byId.get(parentId)?.childrenIds.push(id);
    return id;
  }

  edit(id, newText) {
    const node = this.byId.get(id);
    if (node) node.text = newText; // O(1) lookup!
  }

  deleteSubtree(id) {
    const node = this.byId.get(id);
    if (!node) return;
    if (node.parentId === null) {
      this.rootIds = this.rootIds.filter((r) => r !== id);
    } else {
      const parent = this.byId.get(node.parentId);
      if (parent) parent.childrenIds = parent.childrenIds.filter((c) => c !== id);
    }
    const stack = [id];
    while (stack.length) {
      const curId = stack.pop();
      const cur = this.byId.get(curId);
      if (!cur) continue;
      stack.push(...cur.childrenIds);
      this.byId.delete(curId);
    }
  }
}

function createHistory(initial, maxHistory = 20) {
  let past = [];
  let present = initial;
  let future = [];

  return {
    set(next) {
      if (Object.is(next, present)) return;
      past = [...past.slice(-(maxHistory - 1)), present];
      present = next;
      future = []; // clear redo branch on new action
    },
    undo() {
      if (!past.length) return present;
      const prev = past[past.length - 1];
      past = past.slice(0, -1);
      future = [present, ...future];
      present = prev;
      return present;
    },
    redo() {
      if (!future.length) return present;
      const [next, ...rest] = future;
      past = [...past, present];
      present = next;
      future = rest;
      return present;
    },
    current: () => present,
  };
}

// --- Tests ---
const comments = new CommentStore();
const c1 = comments.add("Root post");
const c2 = comments.add("Reply 1", c1);
comments.add("Nested Reply", c2);
comments.edit(c2, "Reply 1 (edited)");
comments.deleteSubtree(c2); // removes c2 and its nested reply
console.log("Remaining comments:", [...comments.byId.keys()]); // ['c1']

const hist = createHistory("v0");
hist.set("v1");
hist.set("v2");
console.log("Undo:", hist.undo()); // 'v1'
console.log("Redo:", hist.redo()); // 'v2'
hist.undo();
hist.set("v1b"); // clears future 'v2'
console.log("Redo after branch:", hist.redo()); // 'v1b'
