# 3452. Sum of Good Numbers

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/sum-of-good-numbers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array of integers nums and an integer k, an element nums[i] is considered good if
it is strictly greater than the elements at indices i - k and i + k (if those indices exist).
If neither of these indices exists, nums[i] is still considered good.

Return the sum of all the good elements in the array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3452
bun fullcheck 3452
```
