/**
 * Topic: Events — Bubbling, Capturing & Event Delegation (Node-runnable model)
 * Run: node 01-events-bubbling-capturing-delegation.js
 */
"use strict";

class MiniElement {
  constructor(tag, { id = null, classes = [] } = {}) {
    this.tag = tag;
    this.id = id;
    this.classes = new Set(classes);
    this.parent = null;
    this.listeners = new Map(); // type -> [{ fn, capture, once, passive }]
  }

  append(child) {
    child.parent = this;
    return child;
  }

  matches(selector) {
    if (selector.startsWith(".")) return this.classes.has(selector.slice(1));
    if (selector.startsWith("#")) return this.id === selector.slice(1);
    return this.tag.toLowerCase() === selector.toLowerCase();
  }

  closest(selector, boundary = null) {
    let cur = this;
    while (cur) {
      if (cur.matches(selector)) return cur;
      if (cur === boundary) break;
      cur = cur.parent;
    }
    return null;
  }

  addEventListener(type, fn, options = false) {
    const opts = typeof options === "boolean" ? { capture: options } : options;
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push({
      fn,
      capture: Boolean(opts.capture),
      once: Boolean(opts.once),
      passive: Boolean(opts.passive),
    });
  }

  removeEventListener(type, fn, capture = false) {
    const list = this.listeners.get(type);
    if (!list) return;
    this.listeners.set(
      type,
      list.filter((l) => !(l.fn === fn && l.capture === Boolean(capture)))
    );
  }
}

function dispatchDOMEvent(target, type, { bubbles = true, cancelable = true } = {}) {
  const path = [];
  for (let cur = target; cur; cur = cur.parent) path.push(cur);
  // path[0] = target, path[last] = root ancestor

  const event = {
    type,
    target,
    currentTarget: null,
    bubbles,
    cancelable,
    defaultPrevented: false,
    _stopPropagation: false,
    _stopImmediate: false,
    stopPropagation() {
      this._stopPropagation = true;
    },
    stopImmediatePropagation() {
      this._stopImmediate = true;
      this._stopPropagation = true;
    },
    preventDefault() {
      if (this._passive || !this.cancelable) return;
      this.defaultPrevented = true;
    },
  };

  const runListeners = (node, phaseMatch) => {
    const list = [...(node.listeners.get(type) || [])];
    for (const entry of list) {
      if (phaseMatch !== "target" && entry.capture !== (phaseMatch === "capture")) {
        continue;
      }
      if (entry.once) node.removeEventListener(type, entry.fn, entry.capture);
      event.currentTarget = node;
      event._passive = entry.passive;
      entry.fn.call(node, event);
      if (event._stopImmediate) break;
    }
  };

  // 1. Capturing phase (ancestors top-down)
  for (let i = path.length - 1; i >= 1; i--) {
    runListeners(path[i], "capture");
    if (event._stopPropagation) {
      event.currentTarget = null;
      return event;
    }
  }

  // 2. Target phase (registration order regardless of capture flag)
  runListeners(target, "target");
  if (event._stopPropagation || !bubbles) {
    event.currentTarget = null;
    return event;
  }

  // 3. Bubbling phase (ancestors bottom-up)
  for (let i = 1; i < path.length; i++) {
    runListeners(path[i], "bubble");
    if (event._stopPropagation) break;
  }

  event.currentTarget = null; // cleared after dispatch!
  return event;
}

function delegate(container, type, selector, handler) {
  container.addEventListener(type, (e) => {
    const matched = e.target.closest(selector, container);
    if (matched) handler.call(matched, e, matched);
  });
}

// --- Tests ---
const doc = new MiniElement("document");
const list = doc.append(new MiniElement("ul", { id: "todo-list" }));
const item = list.append(new MiniElement("li", { classes: ["todo-item"] }));
const icon = item.append(new MiniElement("span", { classes: ["icon"] }));

const trace = [];
doc.addEventListener("click", () => trace.push("doc:capture"), { capture: true });
list.addEventListener("click", () => trace.push("list:capture"), true);
item.addEventListener("click", () => trace.push("item:bubble"));
item.addEventListener("click", () => trace.push("item:capture"), true); // target fires in reg order
list.addEventListener("click", () => trace.push("list:bubble"));
doc.addEventListener("click", () => trace.push("doc:bubble"));

dispatchDOMEvent(item, "click");
console.log("3-phase trace:", trace);
// ['doc:capture', 'list:capture', 'item:bubble', 'item:capture', 'list:bubble', 'doc:bubble']

// Event delegation with closest() when nested <span> icon is clicked
let delegatedTag = null;
delegate(list, "click", ".todo-item", (_e, matchedEl) => {
  delegatedTag = matchedEl.tag;
});
const ev = dispatchDOMEvent(icon, "click");
console.log("Delegated match for nested icon:", delegatedTag); // 'li'
console.log("currentTarget after dispatch:", ev.currentTarget); // null

// Non-bubbling event (focus) still caught during capture on parent!
let caughtFocusInCapture = false;
list.addEventListener("focus", () => (caughtFocusInCapture = true), { capture: true });
dispatchDOMEvent(item, "focus", { bubbles: false });
console.log("focus caught via capture:", caughtFocusInCapture); // true
