---
topic: cluster vs worker_threads & Scaling
category: Backend / Node.js & Runtime Internals / 02 - Process, Clustering & Worker Threads
type: architecture+coding
priority: high
related_code: ./01-cluster-worker-threads-and-ipc.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# `cluster` vs `worker_threads` & Scaling

| Mechanism | Isolation | Shared Memory? | Best Use Case |
| --- | --- | --- | --- |
| **`cluster` / Containers** | Separate OS processes (own V8 + PID) | No (IPC only) | Scaling HTTP I/O servers across CPU cores (`os.availableParallelism()`) |
| **`worker_threads`** | Threads in one process (own V8 isolate) | Yes (`SharedArrayBuffer` + `Atomics`) | CPU-heavy tasks (image resize, PDF/crypto, ML) without blocking Event Loop |
| **`child_process`** | Separate OS process / binary | No (stdio / IPC) | Running Python scripts, FFmpeg, Git CLI |
