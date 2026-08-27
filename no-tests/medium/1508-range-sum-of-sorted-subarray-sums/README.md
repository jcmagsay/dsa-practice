# 1508. Range Sum of Sorted Subarray Sums

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/range-sum-of-sorted-subarray-sums/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given the array nums consisting of n positive integers. You computed the sum of all
non-empty continuous subarrays from the array and then sorted them in non-decreasing order,
creating a new array of n * (n + 1) / 2 numbers.

Return the sum of the numbers from index left to index right (indexed from 1), inclusive,
in the new array. Since the answer can be a huge number return it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1508
bun fullcheck 1508
```
