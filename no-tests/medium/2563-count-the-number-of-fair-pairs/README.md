# 2563. Count the Number of Fair Pairs

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-the-number-of-fair-pairs/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a 0-indexed integer array nums of size n and two integers lower and upper, return the
number of fair pairs.

A pair (i, j) is fair if:

- 0 <= i < j < n, and
- lower <= nums[i] + nums[j] <= upper

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2563
bun fullcheck 2563
```
