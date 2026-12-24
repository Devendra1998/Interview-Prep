/**
 * Topic: DOM Layout Thrashing, DocumentFragment & Observers (Node-runnable model)
 * Run: node 02-dom-reflow-repaint-and-observers.js
 */
"use strict";

// 1. Simulated Browser Layout Engine counting Forced Synchronous Reflows
class SimulatedBoxDOM {
  constructor(count) {
    this.dirty = false;
    this.forcedReflows = 0;
    this.boxes = Array.from({ length: count }, (_, i) => ({
      width: 100 + i * 10,
      newWidth: 0,
    }));
  }

  writeWidth(i, val) {
    this.boxes[i].newWidth = val;
    this.dirty = true; // marks layout dirty; browser wants to defer reflow until end of frame
  }

  readWidth(i) {
    if (this.dirty) {
      this.forcedReflows++; // forced synchronous reflow!
      this.dirty = false;
    }
    return this.boxes[i].width;
  }
}

function thrashingLoop(dom) {
  for (let i = 0; i < dom.boxes.length; i++) {
    const w = dom.readWidth(i); // read
    dom.writeWidth(i, w * 2); // write -> next iteration's read forces reflow!
  }
}

function batchedReadWrite(dom) {
  const widths = dom.boxes.map((_, i) => dom.readWidth(i)); // all reads first
  for (let i = 0; i < dom.boxes.length; i++) {
    dom.writeWidth(i, widths[i] * 2); // all writes together (0 forced reflows!)
  }
}

// 2. Microtask-batched MutationObserver mental model
class MiniMutationObserver {
  constructor(callback) {
    this.callback = callback;
    this.queue = [];
    this.scheduled = false;
  }
  record(mutation) {
    this.queue.push(mutation);
    if (!this.scheduled) {
      this.scheduled = true;
      queueMicrotask(() => {
        const batch = this.queue.splice(0);
        this.scheduled = false;
        this.callback(batch, this);
      });
    }
  }
}

// --- Tests ---
const thrashDom = new SimulatedBoxDOM(10);
thrashingLoop(thrashDom);
console.log("Thrashing forced reflows (10 items):", thrashDom.forcedReflows); // 9

const batchDom = new SimulatedBoxDOM(10);
batchedReadWrite(batchDom);
console.log("Batched read-then-write forced reflows:", batchDom.forcedReflows); // 0

let callbackCalls = 0;
const observer = new MiniMutationObserver((records) => {
  callbackCalls++;
  console.log("MutationObserver batch count:", callbackCalls, "records:", records.length);
});

// 3 synchronous DOM mutations collapse into 1 microtask batch
observer.record({ type: "childList", added: "li#1" });
observer.record({ type: "childList", added: "li#2" });
observer.record({ type: "attributes", attr: "class" });
console.log("Sync mutations queued before microtask runs");
