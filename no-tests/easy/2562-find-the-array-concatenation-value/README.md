# 2562. Find the Array Concatenation Value

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/find-the-array-concatenation-value/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums.

The concatenation of two numbers is the number formed by concatenating their numerals.

- For example, the concatenation of 15, 49 is 1549.

The concatenation value of nums is initially equal to 0. Perform this operation until nums
becomes empty:

- If nums has a size greater than one, add the value of the concatenation of the first and
  the last element to the concatenation value of nums, and remove those two elements from
  nums. For example, if the nums was [1, 2, 4, 5, 6], add 16 to the concatenation value.
- If only one element exists in nums, add its value to the concatenation value of nums,
  then remove it.

Return the concatenation value of nums.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2562
bun fullcheck 2562
```
