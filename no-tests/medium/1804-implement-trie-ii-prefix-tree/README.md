# 1804. Implement Trie II (Prefix Tree)

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/implement-trie-ii-prefix-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A trie (pronounced as "try") or prefix tree is a tree data structure used to efficiently store
and retrieve keys in a dataset of strings. There are various applications of this data structure,
such as autocomplete and spellchecker.

Implement the Trie class:

- Trie() Initializes the trie object.
- void insert(String word) Inserts the string word into the trie.
- int countWordsEqualTo(String word) Returns the number of instances of the string word in the
  trie.
- int countWordsStartingWith(String prefix) Returns the number of strings in the trie that have
  the string prefix as a prefix.
- void erase(String word) Erases the string word from the trie.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1804
bun fullcheck 1804
```
