# 547. Number of Provinces

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-provinces/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n cities. Some of them are connected, while some are not. If city a is connected
directly with city b, and city b is connected directly with city c, then city a is connected
indirectly with city c.

A province is a group of directly or indirectly connected cities and no other cities outside
of the group.

You are given an n x n matrix isConnected where isConnected[i][j] = 1 if the ith city and the
jth city are directly connected, and isConnected[i][j] = 0 otherwise.

Return the total number of provinces.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 547
bun fullcheck 547
```
