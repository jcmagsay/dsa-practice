# 1681. Minimum Incompatibility

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-incompatibility/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums and an integer k. You are asked to distribute this array
into k subsets of equal size such that there are no two equal elements in the same subset.

A subset's incompatibility is the difference between the maximum and minimum elements in that
array.

Return the minimum possible sum of incompatibilities of the k subsets after distributing the
array optimally, or return -1 if it is not possible.

A subset is a group integers that appear in the array with no particular order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1681
bun fullcheck 1681
```
