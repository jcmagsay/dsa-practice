# 2613. Beautiful Pairs

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/beautiful-pairs/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two 0-indexed integer arrays nums1 and nums2 of the same length. A pair
of indices (i,j) is called beautiful if|nums1[i] - nums1[j]| + |nums2[i] - nums2[j]|
is the smallest amongst all possible indices pairs where i < j.

Return the beautiful pair. In the case that there are multiple beautiful pairs, return
the lexicographically smallest pair.

Note that

- |x| denotes the absolute value of x.
- A pair of indices (i1, j1) is lexicographically smaller than (i2, j2) if i1 < i2
  or i1 == i2 and j1 < j2.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2613
bun fullcheck 2613
```
