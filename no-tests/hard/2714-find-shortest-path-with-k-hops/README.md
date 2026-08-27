# 2714. Find Shortest Path with K Hops

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/find-shortest-path-with-k-hops/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a positive integer n which is the number of nodes of a 0-indexed undirected
weighted connected graph and a 0-indexed 2D array edges where edges[i] = [ui, vi, wi]
indicates that there is an edge between nodes ui and vi with weight wi.

You are also given two nodes s and d, and a positive integer k, your task is to find the
shortest path from s to d, but you can hop over at most k edges. In other words, make the
weight of at most k edges 0 and then find the shortest path from s to d.

Return the length of the shortest path from s to d with the given condition.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2714
bun fullcheck 2714
```
