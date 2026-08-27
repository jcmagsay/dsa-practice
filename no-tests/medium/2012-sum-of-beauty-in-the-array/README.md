# 2012. Sum of Beauty in the Array

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/sum-of-beauty-in-the-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums. For each index i (1 <= i <= nums.length - 2)
the beauty of nums[i] equals:

- 2, if nums[j] < nums[i] < nums[k], for all 0 <= j < i and for all i < k <= nums.length - 1.
- 1, if nums[i - 1] < nums[i] < nums[i + 1], and the previous condition is not satisfied.
- 0, if none of the previous conditions holds.

Return the sum of beauty of all nums[i] where 1 <= i <= nums.length - 2.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2012
bun fullcheck 2012
```
