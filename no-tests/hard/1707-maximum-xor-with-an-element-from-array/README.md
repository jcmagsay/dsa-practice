# 1707. Maximum XOR With an Element From Array

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-xor-with-an-element-from-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array nums consisting of non-negative integers. You are also given a queries
array, where queries[i] = [xi, mi].

The answer to the ith query is the maximum bitwise XOR value of xi and any element of nums that
does not exceed mi. In other words, the answer is max(nums[j] XOR xi) for all j such that
nums[j] <= mi. If all elements in nums are larger than mi, then the answer is -1.

Return an integer array answer where answer.length == queries.length and answer[i] is the
answer to the ith query.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1707
bun fullcheck 1707
```
