/**
 * Topic: Trie Prefix Autocomplete Engine (Cmd+K Command Palette)
 * Run: node 02-trie-autocomplete-and-text-search.js
 */
"use strict";

class Trie {
  constructor() {
    this.root = { children: new Map(), isWord: false };
  }

  insert(word) {
    let cur = this.root;
    for (const ch of word.toLowerCase()) {
      if (!cur.children.has(ch)) cur.children.set(ch, { children: new Map(), isWord: false });
      cur = cur.children.get(ch);
    }
    cur.isWord = true;
  }

  autocomplete(prefix, limit = 5) {
    let cur = this.root;
    const lower = prefix.toLowerCase();
    for (const ch of lower) {
      if (!cur.children.has(ch)) return [];
      cur = cur.children.get(ch);
    }
    const results = [];
    (function dfs(node, acc) {
      if (results.length >= limit) return;
      if (node.isWord) results.push(acc);
      for (const [ch, next] of node.children) dfs(next, acc + ch);
    })(cur, lower);
    return results;
  }
}

const trie = new Trie();
["react", "redux", "relay", "vite", "vitest"].forEach((w) => trie.insert(w));
console.log("Prefix 're' (limit 2):", trie.autocomplete("re", 2)); // ['react', 'redux']
console.log("Prefix 'vi':", trie.autocomplete("vi", 5)); // ['vite', 'vitest']
