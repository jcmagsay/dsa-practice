# 2737. Find the Closest Marked Node

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-the-closest-marked-node/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a positive integer n which is the number of nodes of a 0-indexed directed
weighted graph and a 0-indexed 2D array edges where edges[i] = [ui, vi, wi] indicates
that there is an edge from node ui to node vi with weight wi.

You are also given a node s and a node array marked; your task is to find the minimum
distance from s to any of the nodes in marked.

Return an integer denoting the minimum distance from s to any node in marked or -1 if
there are no paths from s to any of the marked nodes.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2737
bun fullcheck 2737
```
