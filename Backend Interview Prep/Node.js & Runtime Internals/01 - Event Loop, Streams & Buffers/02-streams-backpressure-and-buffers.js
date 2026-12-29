/**
 * Topic: Node Stream Pipeline with Transform & Automatic Error Cleanup
 * Run: node 02-streams-backpressure-and-buffers.js
 */
"use strict";
const { Readable, Transform, Writable } = require("node:stream");
const { pipeline } = require("node:stream/promises");

(async () => {
  const chunks = [];
  const source = Readable.from(["alice\n", "bob\n", "dev\n"]);

  const toUpperTransform = new Transform({
    transform(chunk, _enc, cb) {
      cb(null, chunk.toString().toUpperCase());
    },
  });

  const sink = new Writable({
    write(chunk, _enc, cb) {
      chunks.push(chunk.toString().trim());
      cb();
    },
  });

  await pipeline(source, toUpperTransform, sink);
  console.log("Pipeline transformed lines:", chunks); // ['ALICE', 'BOB', 'DEV']
})();
