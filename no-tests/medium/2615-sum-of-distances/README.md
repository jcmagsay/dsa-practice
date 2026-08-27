# 2615. Sum of Distances

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/sum-of-distances/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums. There exists an array arr of length nums.length,
where arr[i] is the sum of |i - j| over all j such that nums[j] == nums[i] and j != i. If there
is no such j, set arr[i] to be 0.

Return the array arr.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2615
bun fullcheck 2615
```
