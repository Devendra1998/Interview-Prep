/**
 * Topic: Toast Queue Manager (Max Visible + Pause/Resume) & Roving Tabs Logic
 * Run: node 03-toast-modal-and-tabs-widgets.js
 */
"use strict";

class ToastManager {
  constructor({ maxVisible = 2, defaultDuration = 3000 } = {}) {
    this.maxVisible = maxVisible;
    this.defaultDuration = defaultDuration;
    this.visible = [];
    this.queue = [];
    this.nextId = 1;
  }

  push(message, duration = this.defaultDuration) {
    const toast = { id: this.nextId++, message, remainingMs: duration, paused: false };
    if (this.visible.length < this.maxVisible) this.visible.push(toast);
    else this.queue.push(toast);
    return toast.id;
  }

  dismiss(id) {
    this.visible = this.visible.filter((t) => t.id !== id);
    this.queue = this.queue.filter((t) => t.id !== id);
    while (this.visible.length < this.maxVisible && this.queue.length > 0) {
      this.visible.push(this.queue.shift());
    }
  }

  tick(elapsedMs) {
    const expired = [];
    for (const t of this.visible) {
      if (t.paused) continue;
      t.remainingMs -= elapsedMs;
      if (t.remainingMs <= 0) expired.push(t.id);
    }
    for (const id of expired) this.dismiss(id);
  }

  setPaused(id, paused) {
    const toast = this.visible.find((t) => t.id === id);
    if (toast) toast.paused = paused;
  }
}

class RovingTabs {
  constructor(tabs) {
    this.tabs = tabs;
    this.activeIdx = 0;
  }
  onKeyDown(key) {
    const n = this.tabs.length;
    if (key === "ArrowRight") this.activeIdx = (this.activeIdx + 1) % n;
    else if (key === "ArrowLeft") this.activeIdx = (this.activeIdx - 1 + n) % n;
    else if (key === "Home") this.activeIdx = 0;
    else if (key === "End") this.activeIdx = n - 1;
    return this.tabs[this.activeIdx];
  }
}

// --- Tests ---
const toasts = new ToastManager({ maxVisible: 2, defaultDuration: 100 });
const id1 = toasts.push("Saved");
const id2 = toasts.push("Uploaded");
toasts.push("Synced"); // queued because maxVisible = 2

toasts.setPaused(id1, true); // user hovers toast #1
toasts.tick(120); // toast #2 expires -> #3 promoted, #1 stays visible because paused!
console.log(
  "Visible toast IDs after hover pause:",
  toasts.visible.map((t) => `${t.id}:${t.message}`)
); // ['1:Saved', '3:Synced']
toasts.dismiss(id1);

const tabs = new RovingTabs(["Overview", "Specs", "Reviews"]);
console.log("ArrowLeft wraps to:", tabs.onKeyDown("ArrowLeft")); // 'Reviews'
console.log("Home jumps to:", tabs.onKeyDown("Home")); // 'Overview'
