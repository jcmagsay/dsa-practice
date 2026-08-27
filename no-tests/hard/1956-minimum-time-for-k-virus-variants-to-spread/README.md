# 1956. Minimum Time For K Virus Variants to Spread

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-time-for-k-virus-variants-to-spread/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n unique virus variants in an infinite 2D grid. You are given a 2D array points,
where points[i] = [xi, yi] represents a virus originating at (xi, yi) on day 0. Note that
it is possible for multiple virus variants to originate at the same point.

Every day, each cell infected with a virus variant will spread the virus to all neighboring
points in the four cardinal directions (i.e. up, down, left, and right). If a cell has multiple
variants, all the variants will spread without interfering with each other.

Given an integer k, return the minimum integer number of days for any point to contain at least
k of the unique virus variants.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1956
bun fullcheck 1956
```
