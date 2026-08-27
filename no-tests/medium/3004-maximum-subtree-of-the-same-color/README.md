# 3004. Maximum Subtree of the Same Color

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-subtree-of-the-same-color/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 2D integer array edges representing a tree with n nodes, numbered from
0 to n - 1, rooted at node 0, where edges[i] = [ui, vi] means there is an edge between
the nodes vi and ui.

You are also given a 0-indexed integer array colors of size n, where colors[i] is the
color assigned to node i.

We want to find a node v such that every node in the subtree of v has the same color.

Return the size of such subtree with the maximum number of nodes possible.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3004
bun fullcheck 3004
```
