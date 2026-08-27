# 1443. Minimum Time to Collect All Apples in a Tree

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-time-to-collect-all-apples-in-a-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an undirected tree consisting of n vertices numbered from 0 to n-1, which has some apples
in their vertices. You spend 1 second to walk over one edge of the tree. Return the minimum time
in seconds you have to spend to collect all apples in the tree, starting at vertex 0 and coming
back to this vertex.

The edges of the undirected tree are given in the array edges, where edges[i] = [ai, bi] means
that exists an edge connecting the vertices ai and bi. Additionally, there is a boolean array
hasApple, where hasApple[i] = true means that vertex i has an apple; otherwise, it does not
have any apple.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1443
bun fullcheck 1443
```
