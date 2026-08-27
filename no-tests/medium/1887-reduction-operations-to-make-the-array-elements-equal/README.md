# 1887. Reduction Operations to Make the Array Elements Equal

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/reduction-operations-to-make-the-array-elements-equal/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer array nums, your goal is to make all elements in nums equal. To complete one
operation, follow these steps:

1. Find the largest value in nums. Let its index be i (0-indexed) and its value be largest.
   If there are multiple elements with the largest value, pick the smallest i.
2. Find the next largest value in nums strictly smaller than largest. Let its value be
   nextLargest.
3. Reduce nums[i] to nextLargest.

Return the number of operations to make all elements in nums equal.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1887
bun fullcheck 1887
```
