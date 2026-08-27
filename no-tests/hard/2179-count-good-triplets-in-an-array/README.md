# 2179. Count Good Triplets in an Array

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/count-good-triplets-in-an-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two 0-indexed arrays nums1 and nums2 of length n, both of which are permutations
of [0, 1, ..., n - 1].

A good triplet is a set of 3 distinct values which are present in increasing order by position
both in nums1 and nums2. In other words, if we consider pos1v as the index of the value v in
nums1 and pos2v as the index of the value v in nums2, then a good triplet will be a set (x, y, z)
where 0 <= x, y, z <= n - 1, such that pos1x < pos1y < pos1z and pos2x < pos2y < pos2z.

Return the total number of good triplets.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2179
bun fullcheck 2179
```
