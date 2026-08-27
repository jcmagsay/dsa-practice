# 1377. Frog Position After T Seconds

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/frog-position-after-t-seconds/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an undirected tree consisting of n vertices numbered from 1 to n. A frog starts
jumping from vertex 1. In one second, the frog jumps from its current vertex to another
unvisited vertex if they are directly connected. The frog can not jump back to a visited
vertex. In case the frog can jump to several vertices, it jumps randomly to one of them
with the same probability. Otherwise, when the frog can not jump to any unvisited vertex,
it jumps forever on the same vertex.

The edges of the undirected tree are given in the array edges, where edges[i] = [ai, bi]
means that exists an edge connecting the vertices ai and bi.

Return the probability that after t seconds the frog is on the vertex target. Answers
within 10-5 of the actual answer will be accepted.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1377
bun fullcheck 1377
```
