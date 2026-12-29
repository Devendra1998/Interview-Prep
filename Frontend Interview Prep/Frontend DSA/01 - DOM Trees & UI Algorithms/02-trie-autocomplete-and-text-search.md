---
topic: Trie Autocomplete & Prefix Search
category: Frontend DSA / 01 - DOM Trees & UI Algorithms
type: dsa+coding
priority: high
related_code: ./02-trie-autocomplete-and-text-search.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Trie Autocomplete & Prefix Search

## Why a Trie Fits Client-Side Command Palettes (`Cmd+K`)
- Scanning 10,000 strings with `.startsWith()` takes $O(N \cdot L)$ every keystroke.
- A **Trie** looks up prefix length $P$ in **$O(P)$** regardless of dictionary size $N$, then DFS-collects top $K$ matches!
- Store optional `topMatches` per node for $O(P)$ top-$K$ command palette autocomplete!
