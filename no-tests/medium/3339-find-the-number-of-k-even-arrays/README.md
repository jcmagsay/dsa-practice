# 3339. Find the Number of K-Even Arrays

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-the-number-of-k-even-arrays/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given three integers n, m, and k.

An array arr is called k-even if there are exactly k indices such that, for each
of these indices i (0 <= i < n - 1):

- (arr[i] * arr[i + 1]) - arr[i] - arr[i + 1] is even.

Return the number of possible k-even arrays of size n where all elements are in the range [1, m].

Since the answer may be very large, return it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3339
bun fullcheck 3339
```
