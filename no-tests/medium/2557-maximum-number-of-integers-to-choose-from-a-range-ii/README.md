# 2557. Maximum Number of Integers to Choose From a Range II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array banned and two integers n and maxSum. You are choosing some
number of integers following the below rules:

- The chosen integers have to be in the range [1, n].
- Each integer can be chosen at most once.
- The chosen integers should not be in the array banned.
- The sum of the chosen integers should not exceed maxSum.

Return the maximum number of integers you can choose following the mentioned rules.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2557
bun fullcheck 2557
```
