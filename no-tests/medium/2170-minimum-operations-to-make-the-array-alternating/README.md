# 2170. Minimum Operations to Make the Array Alternating

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-the-array-alternating/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed array nums consisting of n positive integers.

The array nums is called alternating if:

- nums[i - 2] == nums[i], where 2 <= i <= n - 1.
- nums[i - 1] != nums[i], where 1 <= i <= n - 1.

In one operation, you can choose an index i and change nums[i] into any positive integer.

Return the minimum number of operations required to make the array alternating.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2170
bun fullcheck 2170
```
