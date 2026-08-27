# 1330. Reverse Subarray To Maximize Array Value

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/reverse-subarray-to-maximize-array-value/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums. The value of this array is defined as the sum
of |nums[i] - nums[i + 1]| for all 0 <= i < nums.length - 1.

You are allowed to select any subarray of the given array and reverse it. You can
perform this operation only once.

Find maximum possible value of the final array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1330
bun fullcheck 1330
```
