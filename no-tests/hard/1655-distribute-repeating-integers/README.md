# 1655. Distribute Repeating Integers

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/distribute-repeating-integers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of n integers, nums, where there are at most 50 unique values in
the array. You are also given an array of m customer order quantities, quantity, where
quantity[i] is the amount of integers the ith customer ordered. Determine if it is possible
to distribute nums such that:

- The ith customer gets exactly quantity[i] integers,
- The integers the ith customer gets are all equal, and
- Every customer is satisfied.

Return true if it is possible to distribute nums according to the above conditions.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1655
bun fullcheck 1655
```
