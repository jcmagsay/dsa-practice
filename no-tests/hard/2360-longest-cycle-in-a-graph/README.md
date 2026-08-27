# 2360. Longest Cycle in a Graph

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/longest-cycle-in-a-graph/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a directed graph of n nodes numbered from 0 to n - 1, where each node has at
most one outgoing edge.

The graph is represented with a given 0-indexed array edges of size n, indicating that
there is a directed edge from node i to node edges[i]. If there is no outgoing edge from
node i, then edges[i] == -1.

Return the length of the longest cycle in the graph. If no cycle exists, return -1.

A cycle is a path that starts and ends at the same node.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2360
bun fullcheck 2360
```
