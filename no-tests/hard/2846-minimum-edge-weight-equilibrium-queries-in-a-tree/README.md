# 2846. Minimum Edge Weight Equilibrium Queries in a Tree

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-edge-weight-equilibrium-queries-in-a-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is an undirected tree with n nodes labeled from 0 to n - 1. You are given the integer n and
a 2D integer array edges of length n - 1, where edges[i] = [ui, vi, wi] indicates that there is
an edge between nodes ui and vi with weight wi in the tree.

You are also given a 2D integer array queries of length m, where queries[i] = [ai, bi]. For each
query, find the minimum number of operations required to make the weight of every edge on the
path from ai to bi equal. In one operation, you can choose any edge of the tree and change its
weight to any value.

Note that:

- Queries are independent of each other, meaning that the tree returns to its initial state on
  each new query.
- The path from ai to bi is a sequence of distinct nodes starting with node ai and ending with
  node bi such that every two adjacent nodes in the sequence share an edge in the tree.

Return an array answer of length m where answer[i] is the answer to the ith query.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2846
bun fullcheck 2846
```
