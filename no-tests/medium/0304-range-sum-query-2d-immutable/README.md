# 304. Range Sum Query 2D - Immutable

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/range-sum-query-2d-immutable/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a 2D matrix matrix, handle multiple queries of the following type:

- Calculate the sum of the elements of matrix inside the rectangle defined by its upper
  left corner (row1, col1) and lower right corner (row2, col2).

Implement the NumMatrix class:

- NumMatrix(int[][] matrix) Initializes the object with the integer matrix matrix.
- int sumRegion(int row1, int col1, int row2, int col2) Returns the sum of the elements
  of matrix inside the rectangle defined by its upper left corner (row1, col1) and lower
  right corner (row2, col2).

You must design an algorithm where sumRegion works on O(1) time complexity.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 304
bun fullcheck 304
```
