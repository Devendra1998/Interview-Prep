---
title: Interview Prep Two-Way Sync Log
github_repo: https://github.com/Devendra1998/Interview-Prep.git
github_branch: main
gdrive_root_folder_id: 1m6cSGOh8Aa0cLUdRpL1DZ4s5Y0uRMqiz
last_sync_at: 2026-12-29T15:34:00+05:30
last_modified_by: Modified by Laptop
sync_status: in-sync
---

# Interview Prep — GitHub ↔ Google Drive Sync Log

This file tracks all changes made from **GitHub (Laptop)** and **Google Drive (Phone)** with exact file paths so both sources stay synchronized.

## Sync Protocol

1. **Editing from Phone (Google Drive)**:
   - Update the target file (or add a note/update) in Google Drive and mark `Modified by Phone` inside that file.
   - Add a new row under **Pending Queue** below with `Source: Google Drive`, `Device Tag: Modified by Phone`, and the exact relative `File Path`.
2. **Syncing on Laptop (GitHub + Local)**:
   - Read pending entries from Google Drive (via `gdrive`), pull updated files into the local `Interview Prep` folder, commit & push to GitHub (`main`), and mark those rows `synced` under **Sync History Log**.
   - Whenever new topics or edits are pushed from Laptop (`Modified by Laptop`), upload/update the same files in Google Drive and log the commit SHA + relative path here.

## Folder ID Mapping (Local / GitHub ↔ Google Drive)

| Relative Path | Google Drive ID | Notes |
| --- | --- | --- |
| `/` (`Interview Prep`) | `1m6cSGOh8Aa0cLUdRpL1DZ4s5Y0uRMqiz` | Repo root |
| `PROGRESS.md` | `18n8yxBRZ6Z8_t1GnkiFz4QVoJ2NJO-ez` | Master progress tracker |
| `Backend Interview Prep/` | `1vZIKUm_vkCsUpRLis8IdJAxLpkFqc04l` | 6 Backend tracks (60 files: guides, SQL, runnable JS/TS) |
| `Frontend Interview Prep/` | `1H9VNl707PRu8g2O-oLPMW0-VsQaoUaWQ` | Frontend root |
| `Frontend Interview Prep/JavaScript/` | `1WvCP2_Q9_OEhnk3cy2215zMZ70C2xoJP` | JS interview modules |
| `Frontend Interview Prep/JavaScript/01 - Fundamentals/` | `1f4zyJ1LvgsSbkXoL3XmpsUQ7JrgaXQIH` | 22 files synced (`.md` + `.js`) |
| `Frontend Interview Prep/JavaScript/02 - Async JavaScript/` | `1YgRx87sYx6BFE-Z7ZrLFMV-V5JjNLc3r` | Upcoming |
| `Frontend Interview Prep/JavaScript/03 - Coding & Polyfills/` | `1N4b6PDIL218xQjjZONXXZr2TIQgaY9qh` | Upcoming |
| `Frontend Interview Prep/JavaScript/04 - Browser APIs & DOM/` | `1iJGJu3hq6VrUGTpaicxvtjpotma3dEW5` | 11 files (`README.md` + 5 `.md` + 5 `.js`) |
| `Frontend Interview Prep/JavaScript/05 - Machine Coding/` | `1NSY1rtv7l8Mqq9W7BOrMRD_uHjeKfII6` | 9 files (`README.md` + 4 `.md` + 4 `.js`) |
| `Frontend Interview Prep/JavaScript/06 - Architecture & Internals/` | `1fg103gMX70x8Hy2m8cLSnsQlbo8opy4X` | 9 files (`README.md` + 4 `.md` + 4 `.js`) |
| `Frontend Interview Prep/JavaScript/07 - OOP & Functional Programming/` | `181dlLuW-HDssKd9uyNJRlslNGaIXU7kc` | 9 files (`README.md` + 4 `.md` + 4 `.js`) |
| `Frontend Interview Prep/JavaScript/08 - Security & Performance/` | `1AZekCHd4nbcHXwA61N1d_HcjkjJIdUiO` | 9 files (`README.md` + 4 `.md` + 4 `.js`) |

## Pending Queue (Changes Waiting to Sync)

| Timestamp | Source | Device Tag | File Path | Change Summary | Target Sync |
| --- | --- | --- | --- | --- | --- |
| _None_ | — | — | — | All files currently in sync | — |

## Sync History Log

| Timestamp | Source | Device Tag | File Path(s) | Reference (Commit / Drive ID) | Summary | Synced To |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-18 16:31 IST | GitHub / Laptop | `Modified by Laptop` | `PROGRESS.md`, `.gitignore`, `Backend Interview Prep/.gitkeep`, `Frontend Interview Prep/JavaScript/01 - Fundamentals/*` (22 files), `02`–`08/.gitkeep` | GitHub commit `5184597` | Initialized repo and pushed JavaScript Fundamentals (`01`–`11` `.md` + 10 `.js` + `README.md`) + `PROGRESS.md` | GitHub (`main`) |
| 2026-12-18 16:38 IST | Google Drive / Laptop | `Modified by Laptop` | `PROGRESS.md`, `Frontend Interview Prep/JavaScript/01 - Fundamentals/*` (22 files) | Drive root `1m6cSGOh8Aa0cLUdRpL1DZ4s5Y0uRMqiz` | Uploaded folder tree, `PROGRESS.md`, and all 22 `01 - Fundamentals` files; trashed 2 duplicate uploads | Google Drive |
| 2026-12-18 16:40 IST | GitHub & Google Drive | `Modified by Laptop` | `SYNC_LOG.md` | `84d975a` / `1AdfiWYgwxIG2dK8qZDsNQ1IxJSpBkrYO` | Created two-way sync tracker in both GitHub and Google Drive | GitHub & Google Drive |
| 2026-12-18 17:25 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/01 - Fundamentals/01-execution-context-and-call-stack.md`, `PROGRESS.md`, `SYNC_LOG.md` | `009a720` / Drive updated | Completed mock round on Execution Context (`status: studied`, `confidence: 3/5`) and added practice notes | GitHub & Google Drive |
| 2026-12-18 17:46 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/01 - Fundamentals/01-execution-context-and-stack.js`, `01-execution-context-and-call-stack.md`, `SYNC_LOG.md` | `4313ff8` / `01-...-stack.js` synced to Drive | Added 3 code-round demos (`let`+`function` SyntaxError, `typeof fn === "function"`, sync `try/catch` vs `setTimeout`) | GitHub (`4313ff8`), partial Drive |
| 2026-12-18 18:10 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/01 - Fundamentals/02-hoisting-and-tdz.js`, `02-hoisting-and-tdz.md`, `PROGRESS.md`, `SYNC_LOG.md` | `8cfe904` / Drive updated | Completed Hoisting & TDZ mock round (`status: studied`, `confidence: 3/5`) and added 3 TDZ/hoisting demos | GitHub & Google Drive |
| 2026-12-18 19:53 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/01 - Fundamentals/03-closures-and-scope.js`, `03-scope-closures-and-lexical-env.md`, `PROGRESS.md`, `SYNC_LOG.md` | `b2503ea` / Drive pending | Completed Scope & Closures mock round (`status: studied`, `confidence: 3/5`) and added independent instances, IIFE `var` loop fix, and `once` `this` demos | GitHub (`b2503ea`) |
| 2026-12-18 20:16 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/01 - Fundamentals/04-coercion-and-equality.js`, `04-data-types-and-type-coercion.md`, `PROGRESS.md`, `SYNC_LOG.md` | `37338bf` / Drive updated | Completed Data Types & Coercion mock round (`status: studied`, `confidence: 3/5`) and added `==`, `isNaN`, plain object, and `Number.EPSILON` demos | GitHub & Google Drive |
| 2026-12-19 09:42 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/01 - Fundamentals/05-this-binding.js`, `05-this-keyword-and-binding.md`, `PROGRESS.md`, `SYNC_LOG.md` | `75b06e6` / Drive updated | Completed `this` Keyword & Binding mock round (`status: studied`, `confidence: 4/5`) and added nested regular/arrow, double `bind`, `setTimeout` fixes, and constructor return demos | GitHub & Google Drive |
| 2026-12-19 10:41 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/01 - Fundamentals/06-prototypes-inheritance.js`, `06-prototypes-and-inheritance.md`, `PROGRESS.md`, `SYNC_LOG.md` | `59313b9` / Drive updated | Completed Prototypes & Inheritance mock round (`status: studied`, `confidence: 2/5`) and added `.prototype` vs `getPrototypeOf`, shadowing+`delete`, `hasOwnProperty` trap, and `class` demos | GitHub & Google Drive |
| 2026-12-19 17:34 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/01 - Fundamentals/07-es6-plus-features.js`, `07-es6-plus-features.md`, `PROGRESS.md`, `SYNC_LOG.md` | `bd347f5` / Drive updated | Completed ES6+ Modern Features mock round (`status: studied`, `confidence: 3/5`) and added destructuring `null` vs `undefined`, `Map` key reference, `Symbol`, and Generator demos | GitHub & Google Drive |
| 2026-12-19 18:16 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/01 - Fundamentals/08-memory-management-and-gc.md`, `PROGRESS.md`, `SYNC_LOG.md` | `d185562` / Drive updated | Completed Memory Management & GC mock round (`status: studied`, `confidence: 4/5`) and added practice notes | GitHub & Google Drive |
| 2026-12-19 20:06 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/01 - Fundamentals/09-functions-currying-and-iife.js`, `09-functions-currying-iife-and-strict-mode.md`, `PROGRESS.md`, `SYNC_LOG.md` | `8c336da` / Drive updated | Completed Functions, Currying, IIFE & Strict Mode mock round (`status: studied`, `confidence: 4/5`) and added `fn.length`, multi-arg currying, `arguments`, and strict write demos | GitHub & Google Drive |
| 2026-12-20 18:15 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/01 - Fundamentals/10-objects-copy-and-descriptors.js`, `10-objects-copying-descriptors-and-immutability.md`, `PROGRESS.md`, `SYNC_LOG.md` | `f9beda8` / Drive pending | Completed Objects, Copying & Descriptors mock round (`status: studied`, `confidence: 3/5`) and added `structuredClone`, `seal`, descriptor conflicts, and `deepFreeze` demos | GitHub (`f9beda8`) |
| 2026-12-20 18:38 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/01 - Fundamentals/11-error-handling-and-loops.js`, `11-error-handling-operators-and-gotchas.md`, `PROGRESS.md`, `SYNC_LOG.md` | `77cf9d8` / Drive pending | Completed Error Handling & Control Flow mock round (`status: studied`, `confidence: 4/5`; 11/11 Fundamentals done!) and added `try/finally`, `??` mixing, and sparse array demos | GitHub (`77cf9d8`) |
| 2026-12-20 18:41 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/02 - Async JavaScript/*` (11 files), `PROGRESS.md`, `SYNC_LOG.md` | `e46fc2b` / Drive pending | Created `02 - Async JavaScript` (`README.md`, 5 `.md` guides, 5 verified `.js` files) and updated `PROGRESS.md` | GitHub (`e46fc2b`) |
| 2026-12-21 10:55 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/02 - Async JavaScript/01-event-loop-order.js`, `01-event-loop-microtasks-macrotasks.md`, `PROGRESS.md`, `SYNC_LOG.md` | `e2725f6` / Drive pending | Completed Event Loop mock round (`status: studied`, `confidence: 3/5`) and added Promise executor, `async/await`, and `process.nextTick` demos | GitHub (`e2725f6`) |
| 2026-12-21 14:05 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/02 - Async JavaScript/02-callbacks-pattern.js`, `02-callbacks-and-inversion-of-control.md`, `PROGRESS.md`, `SYNC_LOG.md` | `c748f33` / partial Drive | Completed Callbacks & IoC mock round (`status: studied`, `confidence: 4/5`) and added `promisify` `this` binding and single-settlement demos | GitHub (`c748f33`) |
| 2026-12-21 14:40 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/02 - Async JavaScript/03-promises-and-combinators.js`, `03-promises-and-combinators.md`, `PROGRESS.md`, `SYNC_LOG.md` | `72b37bd` / Drive (`01`–`03` synced) | Completed Promises & Combinators mock round (`status: studied`, `confidence: 4/5`) and added `finally`, `.then(fn,err)`, input order, and `AggregateError.errors` demos | GitHub & Google Drive |
| 2026-12-22 08:55 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/02 - Async JavaScript/04-async-await-patterns.js`, `04-async-await-and-error-handling.md`, `PROGRESS.md`, `SYNC_LOG.md` | `d4351a2` / Drive synced | Completed `async`/`await` mock round (`status: studied`, `confidence: 4/5`) and added concurrent start, `await 42`, and `forEach` vs `for...of` demos | GitHub & Google Drive |
| 2026-12-22 12:00 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/02 - Async JavaScript/05-concurrency-*`, `03 - Coding & Polyfills/*` (13 files), `PROGRESS.md`, `SYNC_LOG.md` | `7722172` / Drive synced | Completed Topic 05 (`02 - Async JavaScript` 5/5!) and created `03 - Coding & Polyfills` (6 `.md` + 6 verified `.js` + `README.md`) | GitHub & Google Drive |
| 2026-12-23 17:32 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/03 - Coding & Polyfills/01-function-polyfills.js`, `01-function-polyfills.md`, `PROGRESS.md`, `SYNC_LOG.md` | `af0b3c3` / Drive synced | Completed Function Polyfills mock round (`status: studied`, `confidence: 4/5`) and added callable guards and edge-case tests | GitHub & Google Drive |
| 2026-12-23 18:56 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/03 - Coding & Polyfills/02-array-polyfills.js`, `02-array-polyfills.md`, `PROGRESS.md`, `SYNC_LOG.md` | `269b323` / Drive pending | Completed Array Polyfills mock round (`status: studied`, `confidence: 4/5`), fixed `Object(this)` + `len` snapshot, and added edge-case tests | GitHub (`269b323`) |
| 2026-12-23 19:33 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/03 - Coding & Polyfills/03-promise-combinator-polyfills.js`, `03-promise-combinator-polyfills.md`, `PROGRESS.md`, `SYNC_LOG.md` | `947729c` / Drive synced | Completed Promise Combinator Polyfills mock round (`status: studied`, `confidence: 3/5`), fixed `[...iterable]`, and added `promiseAllSettledViaAll` & edge tests | GitHub & Google Drive |
| 2026-12-24 08:45 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/03 - Coding & Polyfills/04-debounce-and-throttle.js`, `04-debounce-and-throttle.md`, `PROGRESS.md`, `SYNC_LOG.md` | `43948f4` / Drive synced | Completed Rate Limiting (`debounce` & `throttle`) mock round (`status: studied`, `confidence: 4/5`) and added leading, `.cancel()`, and `this` tests | GitHub & Google Drive |
| 2026-12-24 16:33 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/03 - Coding & Polyfills/05-deep-clone-equal-flatten.js`, `05-deep-clone-equal-flatten.md`, `PROGRESS.md`, `SYNC_LOG.md` | Pending push / Drive sync | Completed Deep Utilities mock round (`status: studied`, `confidence: 3/5`), added `Map`/`Set` clone, fixed `Date` vs `{}`, and added edge tests | GitHub & Google Drive |
| 2026-12-24 17:06 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/03 - Coding & Polyfills/06-event-emitter-and-lru-cache.js`, `06-event-emitter-and-lru-cache.md`, `PROGRESS.md`, `SYNC_LOG.md` | `093388a` / Drive synced | Completed Classic JS Systems mock round (`status: studied`, `confidence: 3/5`; `03 - Coding & Polyfills` 6/6!) and added `once`+`off`, `put` MRU, and `LRUCache(0)` edge tests | GitHub & Google Drive |
| 2026-12-24 17:10 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/04 - Browser APIs & DOM/*` (11 files), `PROGRESS.md`, `SYNC_LOG.md` | `023b19b` / Drive pending | Created `04 - Browser APIs & DOM` (`README.md`, 5 `.md` guides, 5 verified `.js` files) and updated `PROGRESS.md` | GitHub (`023b19b`) |
| 2026-12-29 14:15 IST | GitHub & Google Drive | `Modified by Laptop` | `Frontend Interview Prep/JavaScript/05`–`08/*` (36 files), `PROGRESS.md`, `SYNC_LOG.md` | `7815641` / Drive trackers updated | Created remaining JS modules `05`–`08` (4 `README.md`, 16 `.md` guides, 16 verified `.js` demos) and updated `PROGRESS.md` | GitHub (`7815641`) |
| 2026-12-29 15:10 IST | GitHub / Laptop | `Modified by Laptop` | `Frontend Interview Prep/React/*` (32 files), `Next.js/*` (25 files), `TypeScript/*` (25 files), `PROGRESS.md`, `SYNC_LOG.md` | `d0f8839` | Created React (6 modules), Next.js (5 modules), and TypeScript (5 modules) folders with `.md` guides and `.jsx`/`.tsx`/`.ts` files (10 `.ts` verified in Node) | GitHub (`d0f8839`) |
| 2026-12-29 15:18 IST | GitHub / Laptop | `Modified by Laptop` | `Frontend Interview Prep/HTML & CSS/*` (15), `Testing & Debugging/*` (10), `Frontend System Design/*` (10), `Build Tooling & DevOps/*` (10), `Frontend DSA/*` (10), `PROGRESS.md`, `SYNC_LOG.md` | `2a78b0a` | Created 5 remaining Frontend tracks (55 files total; all 16 `.js`/`.test.js`/`.ts` files verified in Node v24) and updated `PROGRESS.md` | GitHub (`2a78b0a`) |
| 2026-12-29 15:25 IST | GitHub / Laptop | `Modified by Laptop` | `Backend Interview Prep/*` (60 files across 6 tracks), `PROGRESS.md`, `SYNC_LOG.md` | `44d5b50` | Created complete Backend prep curriculum (6 tracks, 12 modules, 60 files; all 22 `.js`/`.ts`/`.test.js` verified in Node v24) and updated `PROGRESS.md` | GitHub (`44d5b50`) |
| 2026-12-29 15:30 IST | GitHub / Laptop | `Modified by Laptop` | `Deployment & DevOps/*` (20 files across 4 modules), `PROGRESS.md`, `SYNC_LOG.md` | `e91731d` | Created `Deployment & DevOps` (`Dockerfile`, `docker-compose.yml`, `nginx.conf`, `deploy.yml`, `k8s-deployment.yaml`, 8 `.md` guides, 3 verified `.js` simulations) | GitHub (`e91731d`) |
| 2026-12-29 15:34 IST | GitHub / Laptop | `Modified by Laptop` | `Architecture and Tech Decisions/*` (15 files across 3 modules), `PROGRESS.md`, `SYNC_LOG.md` | Pending push | Created `Architecture and Tech Decisions` (decision matrices, ADR template/example, blueprints, 5 verified `.ts` recommenders) | Pending |
