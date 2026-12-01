# 238. Product of Array Except Self

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/product-of-array-except-self/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer array nums, return an array answer such that answer[i] is equal to the product
of all the elements of nums except nums[i].

The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer.

You must write an algorithm that runs in O(n) time and without using the division operation.

## Input constraints

- `2 <= nums.length <= 10^5`
- `-30 <= nums[i] <= 30`
- Every prefix or suffix product fits a signed 32-bit integer.

## Examples and test coverage

### Lite · core behavior

- **positive numbers**
  - Input: `[[1,2,3,4]]`
  - Expected: `[24,12,8,6]`
- **mixed signs without zero**
  - Input: `[[-1,1,-3,3]]`
  - Expected: `[-9,9,-3,3]`
- **three positive factors**
  - Input: `[[2,3,5]]`
  - Expected: `[15,10,6]`
- **all ones**
  - Input: `[[1,1,1]]`
  - Expected: `[1,1,1]`
- **three negative factors**
  - Input: `[[-2,-3,-4]]`
  - Expected: `[12,8,6]`

### Hard · edge and outlier behavior

- **one zero**
  - Input: `[[-1,1,0,-3,3]]`
  - Expected: `[0,0,9,0,0]`
- **two zeroes**
  - Input: `[[0,2,0,4]]`
  - Expected: `[0,0,0,0]`
- **two entries**
  - Input: `[[2,3]]`
  - Expected: `[3,2]`
- **zero at first index**
  - Input: `[[0,1,2,3]]`
  - Expected: `[6,0,0,0]`
- **ones preserve alternating signs**
  - Input: `[[-1,1,1,-1]]`
  - Expected: `[-1,1,1,-1]`

### Performance · O(n)

- processes maximum-length array (n = 100,000)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 238
bun hard 238
bun perf 238
bun full 238
```
