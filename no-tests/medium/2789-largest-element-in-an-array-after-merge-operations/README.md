# 2789. Largest Element in an Array after Merge Operations

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/largest-element-in-an-array-after-merge-operations/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed array nums consisting of positive integers.

You can do the following operation on the array any number of times:

- Choose an integer i such that 0 <= i < nums.length - 1 and nums[i] <= nums[i + 1].
  Replace the element nums[i + 1] with nums[i] + nums[i + 1] and delete the element
  nums[i] from the array.

Return the value of the largest element that you can possibly obtain in the final array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2789
bun fullcheck 2789
```
