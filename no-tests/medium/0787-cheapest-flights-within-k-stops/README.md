# 787. Cheapest Flights Within K Stops

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/cheapest-flights-within-k-stops/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n cities connected by some number of flights. You are given an array flights where
flights[i] = [fromi, toi, pricei] indicates that there is a flight from city fromi to city
toi with cost pricei.

You are also given three integers src, dst, and k, return the cheapest price from src to dst
with at most k stops. If there is no such route, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 787
bun fullcheck 787
```
