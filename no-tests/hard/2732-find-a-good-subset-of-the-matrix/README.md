# 2732. Find a Good Subset of the Matrix

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/find-a-good-subset-of-the-matrix/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed m x n binary matrix grid.

Let us call a non-empty subset of rows good if the sum of each column of the subset is at
most half of the length of the subset.

More formally, if the length of the chosen subset of rows is k, then the sum of each column
should be at most floor(k / 2).

Return an integer array that contains row indices of a good subset sorted in ascending order.

If there are multiple good subsets, you can return any of them. If there are no good subsets,
return an empty array.

A subset of rows of the matrix grid is any matrix that can be obtained by deleting some (possibly
none or all) rows from grid.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2732
bun fullcheck 2732
```
