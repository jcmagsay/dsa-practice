# 2277. Closest Node to Path in Tree

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/closest-node-to-path-in-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a positive integer n representing the number of nodes in a tree, numbered
from 0 to n - 1 (inclusive). You are also given a 2D integer array edges of length n - 1,
where edges[i] = [node1i, node2i] denotes that there is a bidirectional edge connecting
node1i and node2i in the tree.

You are given a 0-indexed integer array query of length m where query[i] = [starti, endi, nodei]
means that for the ith query, you are tasked with finding the node on the path from starti to
endi that is closest to nodei.

Return an integer array answer of length m, where answer[i] is the answer to the ith query.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2277
bun fullcheck 2277
```
