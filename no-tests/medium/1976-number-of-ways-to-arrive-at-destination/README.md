# 1976. Number of Ways to Arrive at Destination

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are in a city that consists of n intersections numbered from 0 to n - 1 with bi-directional
roads between some intersections. The inputs are generated such that you can reach any
intersection from any other intersection and that there is at most one road between any two
intersections.

You are given an integer n and a 2D integer array roads where roads[i] = [ui, vi, timei] means
that there is a road between intersections ui and vi that takes timei minutes to travel. You
want to know in how many ways you can travel from intersection 0 to intersection n - 1 in the
shortest amount of time.

Return the number of ways you can arrive at your destination in the shortest amount of time.
Since the answer may be large, return it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1976
bun fullcheck 1976
```
