# 1928. Minimum Cost to Reach Destination in Time

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a country of n cities numbered from 0 to n - 1 where all the cities are connected by
bi-directional roads. The roads are represented as a 2D integer array edges where
edges[i] = [xi, yi, timei] denotes a road between cities xi and yi that takes timei minutes
to travel. There may be multiple roads of differing travel times connecting the same two
cities, but no road connects a city to itself.

Each time you pass through a city, you must pay a passing fee. This is represented as a
0-indexed integer array passingFees of length n where passingFees[j] is the amount of dollars
you must pay when you pass through city j.

In the beginning, you are at city 0 and want to reach city n - 1 in maxTime minutes or less.
The cost of your journey is the summation of passing fees for each city that you passed
through at some moment of your journey (including the source and destination cities).

Given maxTime, edges, and passingFees, return the minimum cost to complete your journey,
or -1 if you cannot complete it within maxTime minutes.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1928
bun fullcheck 1928
```
