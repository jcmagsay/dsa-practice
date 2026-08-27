# 2872. Maximum Number of K-Divisible Components

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-number-of-k-divisible-components/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is an undirected tree with n nodes labeled from 0 to n - 1. You are given the integer
n and a 2D integer array edges of length n - 1, where edges[i] = [ai, bi] indicates that
there is an edge between nodes ai and bi in the tree.

You are also given a 0-indexed integer array values of length n, where values[i] is the value
associated with the ith node, and an integer k.

A valid split of the tree is obtained by removing any set of edges, possibly empty, from the
tree such that the resulting components all have values that are divisible by k, where the
value of a connected component is the sum of the values of its nodes.

Return the maximum number of components in any valid split.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2872
bun fullcheck 2872
```
