# 1761. Minimum Degree of a Connected Trio in a Graph

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-degree-of-a-connected-trio-in-a-graph/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an undirected graph. You are given an integer n which is the number of nodes in
the graph and an array edges, where each edges[i] = [ui, vi] indicates that there is an
undirected edge between ui and vi.

A connected trio is a set of three nodes where there is an edge between every pair of them.

The degree of a connected trio is the number of edges where one endpoint is in the trio, and
the other is not.

Return the minimum degree of a connected trio in the graph, or -1 if the graph has no
connected trios.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1761
bun fullcheck 1761
```
