# 2344. Minimum Deletions to Make Array Divisible

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-deletions-to-make-array-divisible/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two positive integer arrays nums and numsDivide. You can delete any number
of elements from nums.

Return the minimum number of deletions such that the smallest element in nums divides
all the elements of numsDivide. If this is not possible, return -1.

Note that an integer x divides y if y % x == 0.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2344
bun fullcheck 2344
```
