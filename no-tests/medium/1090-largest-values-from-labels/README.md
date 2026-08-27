# 1090. Largest Values From Labels

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/largest-values-from-labels/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given n item's value and label as two integer arrays values and labels. You are also
given two integers numWanted and useLimit.

Your task is to find a subset of items with the maximum sum of their values such that:

- The number of items is at most numWanted.
- The number of items with the same label is at most useLimit.

Return the maximum sum.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1090
bun fullcheck 1090
```
