# 1617. Count Subtrees With Max Distance Between Cities

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/count-subtrees-with-max-distance-between-cities/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n cities numbered from 1 to n. You are given an array edges of size n-1, where
edges[i] = [ui, vi] represents a bidirectional edge between cities ui and vi. There exists
a unique path between each pair of cities. In other words, the cities form a tree.

A subtree is a subset of cities where every city is reachable from every other city in the
subset, where the path between each pair passes through only the cities from the subset.
Two subtrees are different if there is a city in one subtree that is not present in the other.

For each d from 1 to n-1, find the number of subtrees in which the maximum distance between
any two cities in the subtree is equal to d.

Return an array of size n-1 where the dth element (1-indexed) is the number of subtrees in
which the maximum distance between any two cities is equal to d.

Notice that the distance between the two cities is the number of edges in the path between them.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1617
bun fullcheck 1617
```
