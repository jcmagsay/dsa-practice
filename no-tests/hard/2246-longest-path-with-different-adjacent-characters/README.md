# 2246. Longest Path With Different Adjacent Characters

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/longest-path-with-different-adjacent-characters/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a tree (i.e. a connected, undirected graph that has no cycles) rooted at node
0 consisting of n nodes numbered from 0 to n - 1. The tree is represented by a 0-indexed array
parent of size n, where parent[i] is the parent of node i. Since node 0 is the root,
parent[0] == -1.

You are also given a string s of length n, where s[i] is the character assigned to node i.

Return the length of the longest path in the tree such that no pair of adjacent nodes on the path
have the same character assigned to them.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2246
bun fullcheck 2246
```
