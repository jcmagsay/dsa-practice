# 2361. Minimum Costs Using the Train Line

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-costs-using-the-train-line/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A train line going through a city has two routes, the regular route and the express route.
Both routes go through the same n + 1 stops labeled from 0 to n. Initially, you start on
the regular route at stop 0.

You are given two 1-indexed integer arrays regular and express, both of length n.
regular[i] describes the cost it takes to go from stop i - 1 to stop i using the regular
route, and express[i] describes the cost it takes to go from stop i - 1 to stop i using
the express route.

You are also given an integer expressCost which represents the cost to transfer from the
regular route to the express route.

Note that:

- There is no cost to transfer from the express route back to the regular route.
- You pay expressCost every time you transfer from the regular route to the express route.
- There is no extra cost to stay on the express route.

Return a 1-indexed array costs of length n, where costs[i] is the minimum cost to reach
stop i from stop 0.

Note that a stop can be counted as reached from either route.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2361
bun fullcheck 2361
```
