# 2270. Number of Ways to Split Array

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-ways-to-split-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums of length n.

nums contains a valid split at index i if the following are true:

- The sum of the first i + 1 elements is greater than or equal to the sum of the
  last n - i - 1 elements.
- There is at least one element to the right of i. That is, 0 <= i < n - 1.

Return the number of valid splits in nums.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2270
bun fullcheck 2270
```
