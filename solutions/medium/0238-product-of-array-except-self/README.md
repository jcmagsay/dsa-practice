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

## Examples

### Obvious cases

**positive numbers**

- Input arguments: `[[1,2,3,4]]`
- Expected: `[24,12,8,6]`

**Why this is correct:** For each index `i`, compute `product(nums[j])` for every `j != i`. Applied to `[1,2,3,4]`, these products are `[24,12,8,6]`; zero entries naturally make the affected products zero.

### Edge and outlier cases

**one zero**

- Input arguments: `[[-1,1,0,-3,3]]`
- Expected: `[0,0,9,0,0]`

**Why this is correct:** For each index `i`, compute `product(nums[j])` for every `j != i`. Applied to `[-1,1,0,-3,3]`, these products are `[0,0,9,0,0]`; zero entries naturally make the affected products zero.

**two zeroes**

- Input arguments: `[[0,2,0,4]]`
- Expected: `[0,0,0,0]`

**Why this is correct:** For each index `i`, compute `product(nums[j])` for every `j != i`. Applied to `[0,2,0,4]`, these products are `[0,0,0,0]`; zero entries naturally make the affected products zero.

**two entries**

- Input arguments: `[[2,3]]`
- Expected: `[3,2]`

**Why this is correct:** For each index `i`, compute `product(nums[j])` for every `j != i`. Applied to `[2,3]`, these products are `[3,2]`; zero entries naturally make the affected products zero.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 238
bun fullcheck 238
```
