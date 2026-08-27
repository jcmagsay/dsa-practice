# 2485. Find the Pivot Integer

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/find-the-pivot-integer/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a positive integer n, find the pivot integer x such that:

- The sum of all elements between 1 and x inclusively equals the sum of all elements between
  x and n inclusively.

Return the pivot integer x. If no such integer exists, return -1. It is guaranteed that there
will be at most one pivot index for the given input.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2485
bun fullcheck 2485
```
