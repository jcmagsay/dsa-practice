# 3431. Minimum Unlocked Indices to Sort Nums

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-unlocked-indices-to-sort-nums/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array nums consisting of integers between 1 and 3, and a binary array
locked of the same size.

We consider nums sortable if it can be sorted using adjacent swaps, where a swap between
two indices i and i + 1 is allowed if nums[i] - nums[i + 1] == 1 and locked[i] == 0.

In one operation, you can unlock any index i by setting locked[i] to 0.

Return the minimum number of operations needed to make nums sortable. If it is not possible
to make nums sortable, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3431
bun fullcheck 3431
```
