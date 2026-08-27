# 1354. Construct Target Array With Multiple Sums

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/construct-target-array-with-multiple-sums/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array target of n integers. From a starting array arr consisting of n 1's,
you may perform the following procedure:

- let x be the sum of all elements currently in your array.
- choose index i, such that 0 <= i < n and set the value of arr at index i to x.
- You may repeat this procedure as many times as needed.

Return true if it is possible to construct the target array from arr, otherwise, return false.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1354
bun fullcheck 1354
```
