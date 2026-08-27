# 3359. Find Sorted Submatrices With Maximum Element at Most K

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/find-sorted-submatrices-with-maximum-element-at-most-k/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 2D matrix grid of size m x n. You are also given a non-negative integer k.

Return the number of submatrices of grid that satisfy the following conditions:

- The maximum element in the submatrix less than or equal to k.
- Each row in the submatrix is sorted in non-increasing order.

A submatrix (x1, y1, x2, y2) is a matrix that forms by choosing all cells grid[x][y]
where x1 <= x <= x2 and y1 <= y <= y2.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3359
bun fullcheck 3359
```
