# 1288. Remove Covered Intervals

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/remove-covered-intervals/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array intervals where intervals[i] = [li, ri] represent the interval [li, ri), remove
all intervals that are covered by another interval in the list.

The interval [a, b) is covered by the interval [c, d) if and only if c <= a and b <= d.

Return the number of remaining intervals.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1288
bun fullcheck 1288
```
