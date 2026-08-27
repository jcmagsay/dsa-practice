# 2143. Choose Numbers From Two Arrays in Range

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/choose-numbers-from-two-arrays-in-range/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two 0-indexed integer arrays nums1 and nums2 of length n.

A range [l, r] (inclusive) where 0 <= l <= r < n is balanced if:

- For every i in the range [l, r], you pick either nums1[i] or nums2[i].
- The sum of the numbers you pick from nums1 equals to the sum of the numbers you pick from
  nums2 (the sum is considered to be 0 if you pick no numbers from an array).

Two balanced ranges from [l1, r1] and [l2, r2] are considered to be different if at least
one of the following is true:

- l1 != l2
- r1 != r2
- nums1[i] is picked in the first range, and nums2[i] is picked in the second range or vice
  versa for at least one i.

Return the number of different ranges that are balanced. Since the answer may be very large,
return it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2143
bun fullcheck 2143
```
