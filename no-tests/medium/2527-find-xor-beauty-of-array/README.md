# 2527. Find Xor-Beauty of Array

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-xor-beauty-of-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums.

The effective value of three indices i, j, and k is defined as ((nums[i] | nums[j]) & nums[k]).

The xor-beauty of the array is the XORing of the effective values of all the possible triplets
of indices (i, j, k) where 0 <= i, j, k < n.

Return the xor-beauty of nums.

Note that:

- val1 | val2 is bitwise OR of val1 and val2.
- val1 & val2 is bitwise AND of val1 and val2.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2527
bun fullcheck 2527
```
