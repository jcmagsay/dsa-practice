# 1937. Maximum Number of Points with Cost

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-number-of-points-with-cost/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an m x n integer matrix points (0-indexed). Starting with 0 points, you want
to maximize the number of points you can get from the matrix.

To gain points, you must pick one cell in each row. Picking the cell at coordinates (r, c)
will add points[r][c] to your score.

However, you will lose points if you pick a cell too far from the cell that you picked in
the previous row. For every two adjacent rows r and r + 1 (where 0 <= r < m - 1), picking
cells at coordinates (r, c1) and (r + 1, c2) will subtract abs(c1 - c2) from your score.

Return the maximum number of points you can achieve.

abs(x) is defined as:

- x for x >= 0.
- -x for x < 0.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1937
bun fullcheck 1937
```
