# 2285. Maximum Total Importance of Roads

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-total-importance-of-roads/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer n denoting the number of cities in a country. The cities are
numbered from 0 to n - 1.

You are also given a 2D integer array roads where roads[i] = [ai, bi] denotes that there
exists a bidirectional road connecting cities ai and bi.

You need to assign each city with an integer value from 1 to n, where each value can
only be used once. The importance of a road is then defined as the sum of the values
of the two cities it connects.

Return the maximum total importance of all roads possible after assigning the values
optimally.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2285
bun fullcheck 2285
```
