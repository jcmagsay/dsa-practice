# 2855. Minimum Right Shifts to Sort the Array

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/minimum-right-shifts-to-sort-the-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed array nums of length n containing distinct positive integers.
Return the minimum number of right shifts required to sort nums and -1 if this is not
possible.

A right shift is defined as shifting the element at index i to index (i + 1) % n, for
all indices.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2855
bun fullcheck 2855
```
