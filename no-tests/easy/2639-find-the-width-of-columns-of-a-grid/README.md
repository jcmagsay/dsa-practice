# 2639. Find the Width of Columns of a Grid

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/find-the-width-of-columns-of-a-grid/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed m x n integer matrix grid. The width of a column is the
maximum length of its integers.

- For example, if grid = [[-10], [3], [12]], the width of the only column is 3
    since -10 is of length 3.

Return an integer array ans of size n where ans[i] is the width of the ith column.

The length of an integer x with len digits is equal to len if x is non-negative, and
len + 1 otherwise.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2639
bun fullcheck 2639
```
