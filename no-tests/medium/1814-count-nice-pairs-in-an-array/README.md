# 1814. Count Nice Pairs in an Array

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-nice-pairs-in-an-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array nums that consists of non-negative integers. Let us define rev(x)
as the reverse of the non-negative integer x. For example, rev(123) = 321, and rev(120) = 21.
A pair of indices (i, j) is nice if it satisfies all of the following conditions:

- 0 <= i < j < nums.length
- nums[i] + rev(nums[j]) == nums[j] + rev(nums[i])

Return the number of nice pairs of indices. Since that number can be too large, return it
modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1814
bun fullcheck 1814
```
