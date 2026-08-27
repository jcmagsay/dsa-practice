# 2247. Maximum Cost of Trip With K Highways

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-cost-of-trip-with-k-highways/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A series of highways connect n cities numbered from 0 to n - 1. You are given a 2D integer array
highways where highways[i] = [city1i, city2i, tolli] indicates that there is a highway that
connects city1i and city2i, allowing a car to go from city1i to city2i and vice versa for a cost
of tolli.

You are also given an integer k. You are going on a trip that crosses exactly k highways. You
may start at any city, but you may only visit each city at most once during your trip.

Return the maximum cost of your trip. If there is no trip that meets the requirements, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2247
bun fullcheck 2247
```
