# 2961. Double Modular Exponentiation

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/double-modular-exponentiation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed 2D array variables where variables[i] = [ai, bi, ci, mi], and an
integer target.

An index i is good if the following formula holds:

- 0 <= i < variables.length
- ((aibi % 10)ci) % mi == target

Return an array consisting of good indices in any order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2961
bun fullcheck 2961
```
