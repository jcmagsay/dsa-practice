# 1630. Arithmetic Subarrays

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/arithmetic-subarrays/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A sequence of numbers is called arithmetic if it consists of at least two elements, and the
difference between every two consecutive elements is the same. More formally, a sequence s
is arithmetic if and only if s[i+1] - s[i] == s[1] - s[0] for all valid i.

For example, these are arithmetic sequences:

- 1, 3, 5, 7, 9
- 7, 7, 7, 7
- 3, -1, -5, -9

The following sequence is not arithmetic:

- 1, 1, 2, 5, 7

You are given an array of n integers, nums, and two arrays of m integers each, l and r,
representing the m range queries, where the ith query is the range [l[i], r[i]]. All the
arrays are 0-indexed.

Return a list of boolean elements answer, where answer[i] is true if the subarray
nums[l[i]], nums[l[i]+1], ... , nums[r[i]] can be rearranged to form an arithmetic
sequence, and false otherwise.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1630
bun fullcheck 1630
```
