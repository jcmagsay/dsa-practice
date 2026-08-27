# 2592. Maximize Greatness of an Array

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximize-greatness-of-an-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums. You are allowed to permute nums into a new
array perm of your choosing.

We define the greatness of nums be the number of indices 0 <= i < nums.length for which
perm[i] > nums[i].

Return the maximum possible greatness you can achieve after permuting nums.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2592
bun fullcheck 2592
```
