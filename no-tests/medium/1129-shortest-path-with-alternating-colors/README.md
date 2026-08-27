# 1129. Shortest Path with Alternating Colors

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/shortest-path-with-alternating-colors/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer n, the number of nodes in a directed graph where the nodes are
labeled from 0 to n - 1. Each edge is red or blue in this graph, and there could be
self-edges and parallel edges.

You are given two arrays redEdges and blueEdges where:

- redEdges[i] = [ai, bi] indicates that there is a directed red edge from node ai
  to node bi in the graph, and
- blueEdges[j] = [uj, vj] indicates that there is a directed blue edge from node uj
  to node vj in the graph.

Return an array answer of length n, where each answer[x] is the length of the shortest
path from node 0 to node x such that the edge colors alternate along the path, or -1
if such a path does not exist.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1129
bun fullcheck 1129
```
