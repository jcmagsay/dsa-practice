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

**mixed signs without zero**

- Input arguments: `[[-1,1,-3,3]]`
- Expected: `[-9,9,-3,3]`

**Why this is correct:** For each index `i`, compute `product(nums[j])` for every `j != i`. Applied to `[-1,1,-3,3]`, these products are `[-9,9,-3,3]`; zero entries naturally make the affected products zero.

**three positive factors**

- Input arguments: `[[2,3,5]]`
- Expected: `[15,10,6]`

**Why this is correct:** For each index `i`, compute `product(nums[j])` for every `j != i`. Applied to `[2,3,5]`, these products are `[15,10,6]`; zero entries naturally make the affected products zero.

**all ones**

- Input arguments: `[[1,1,1]]`
- Expected: `[1,1,1]`

**Why this is correct:** For each index `i`, compute `product(nums[j])` for every `j != i`. Applied to `[1,1,1]`, these products are `[1,1,1]`; zero entries naturally make the affected products zero.

**three negative factors**

- Input arguments: `[[-2,-3,-4]]`
- Expected: `[12,8,6]`

**Why this is correct:** For each index `i`, compute `product(nums[j])` for every `j != i`. Applied to `[-2,-3,-4]`, these products are `[12,8,6]`; zero entries naturally make the affected products zero.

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

**zero at first index**

- Input arguments: `[[0,1,2,3]]`
- Expected: `[6,0,0,0]`

**Why this is correct:** For each index `i`, compute `product(nums[j])` for every `j != i`. Applied to `[0,1,2,3]`, these products are `[6,0,0,0]`; zero entries naturally make the affected products zero.

**ones preserve alternating signs**

- Input arguments: `[[-1,1,1,-1]]`
- Expected: `[-1,1,1,-1]`

**Why this is correct:** For each index `i`, compute `product(nums[j])` for every `j != i`. Applied to `[-1,1,1,-1]`, these products are `[-1,1,1,-1]`; zero entries naturally make the affected products zero.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 238
bun hard 238
bun perf 238
bun full 238
```
