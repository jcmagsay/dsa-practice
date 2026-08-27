# 684. Redundant Connection

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/redundant-connection/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

In this problem, a tree is an undirected graph that is connected and has no cycles.

You are given a graph that started as a tree with n nodes labeled from 1 to n, with
one additional edge added. The added edge has two different vertices chosen from 1
to n, and was not an edge that already existed. The graph is represented as an array
edges of length n where edges[i] = [ai, bi] indicates that there is an edge between
nodes ai and bi in the graph.

Return an edge that can be removed so that the resulting graph is a tree of n nodes.
If there are multiple answers, return the answer that occurs last in the input.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 684
bun fullcheck 684
```
