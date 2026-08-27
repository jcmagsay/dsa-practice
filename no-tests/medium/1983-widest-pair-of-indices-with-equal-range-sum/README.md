# 1983. Widest Pair of Indices With Equal Range Sum

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/widest-pair-of-indices-with-equal-range-sum/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two 0-indexed binary arrays nums1 and nums2. Find the widest pair of indices (i, j)
such that i <= j and nums1[i] + nums1[i+1] + ... + nums1[j] == nums2[i] + nums2[i+1] + ... +
nums2[j].

The widest pair of indices is the pair with the largest distance between i and j. The distance
between a pair of indices is defined as j - i + 1.

Return the distance of the widest pair of indices. If no pair of indices meets the conditions,
return 0.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1983
bun fullcheck 1983
```
