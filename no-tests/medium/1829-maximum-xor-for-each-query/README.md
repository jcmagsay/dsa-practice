# 1829. Maximum XOR for Each Query

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-xor-for-each-query/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a sorted array nums of n non-negative integers and an integer maximumBit.
You want to perform the following query n times:

- Find a non-negative integer k < 2maximumBit such that nums[0] XOR nums[1] XOR ... XOR
  nums[nums.length-1] XOR k is maximized. k is the answer to the ith query.
- Remove the last element from the current array nums.

Return an array answer, where answer[i] is the answer to the ith query.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1829
bun fullcheck 1829
```
