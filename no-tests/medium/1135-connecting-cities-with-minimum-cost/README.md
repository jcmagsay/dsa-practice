# 1135. Connecting Cities With Minimum Cost

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/connecting-cities-with-minimum-cost/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n cities labeled from 1 to n. You are given the integer n and an array
connections where connections[i] = [xi, yi, costi] indicates that the cost of connecting
city xi and city yi (bidirectional connection) is costi.

Return the minimum cost to connect all the n cities such that there is at least one path
between each pair of cities. If it is impossible to connect all the n cities, return -1,

The cost is the sum of the connections' costs used.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1135
bun fullcheck 1135
```
