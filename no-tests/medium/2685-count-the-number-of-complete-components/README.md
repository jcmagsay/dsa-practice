# 2685. Count the Number of Complete Components

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-the-number-of-complete-components/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer n. There is an undirected graph with n vertices, numbered from 0
to n - 1. You are given a 2D integer array edges where edges[i] = [ai, bi] denotes that
there exists an undirected edge connecting vertices ai and bi.

Return the number of complete connected components of the graph.

A connected component is a subgraph of a graph in which there exists a path between any
two vertices, and no vertex of the subgraph shares an edge with a vertex outside of the
subgraph.

A connected component is said to be complete if there exists an edge between every pair of
its vertices.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2685
bun fullcheck 2685
```
