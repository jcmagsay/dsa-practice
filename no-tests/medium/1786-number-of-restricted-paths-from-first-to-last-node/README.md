# 1786. Number of Restricted Paths From First to Last Node

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-restricted-paths-from-first-to-last-node/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is an undirected weighted connected graph. You are given a positive integer n which
denotes that the graph has n nodes labeled from 1 to n, and an array edges where each
edges[i] = [ui, vi, weighti] denotes that there is an edge between nodes ui and vi with
weight equal to weighti.

A path from node start to node end is a sequence of nodes [z0, z1, z2, ..., zk] such that
z0 = start and zk = end and there is an edge between zi and zi+1 where 0 <= i <= k-1.

The distance of a path is the sum of the weights on the edges of the path. Let
distanceToLastNode(x) denote the shortest distance of a path between node n and node x.
A restricted path is a path that also satisfies that
distanceToLastNode(zi) > distanceToLastNode(zi+1) where 0 <= i <= k-1.

Return the number of restricted paths from node 1 to node n. Since that number may be too
large, return it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1786
bun fullcheck 1786
```
