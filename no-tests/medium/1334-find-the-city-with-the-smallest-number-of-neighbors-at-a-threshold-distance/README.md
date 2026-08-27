# 1334. Find the City With the Smallest Number of Neighbors at a Threshold Distance

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n cities numbered from 0 to n-1. Given the array edges where
edges[i] = [fromi, toi, weighti] represents a bidirectional and weighted edge between cities
fromi and toi, and given the integer distanceThreshold.

Return the city with the smallest number of cities that are reachable through some path and whose
distance is at most distanceThreshold, If there are multiple such cities, return the city with
the greatest number.

Notice that the distance of a path connecting cities i and j is equal to the sum of the edges'
weights along that path.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1334
bun fullcheck 1334
```
