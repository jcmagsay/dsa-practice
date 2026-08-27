# 2599. Make the Prefix Sum Non-negative

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/make-the-prefix-sum-non-negative/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums. You can apply the following operation any
number of times:

- Pick any element from nums and put it at the end of nums.

The prefix sum array of nums is an array prefix of the same length as nums such that prefix[i]
is the sum of all the integers nums[j] where j is in the inclusive range [0, i].

Return the minimum number of operations such that the prefix sum array does not contain negative
integers. The test cases are generated such that it is always possible to make the prefix sum
array non-negative.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2599
bun fullcheck 2599
```
