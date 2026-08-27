# 1605. Find Valid Matrix Given Row and Column Sums

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-valid-matrix-given-row-and-column-sums/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two arrays rowSum and colSum of non-negative integers where rowSum[i] is the sum
of the elements in the ith row and colSum[j] is the sum of the elements of the jth column of a
2D matrix. In other words, you do not know the elements of the matrix, but you do know the sums
of each row and column.

Find any matrix of non-negative integers of size rowSum.length x colSum.length that satisfies
the rowSum and colSum requirements.

Return a 2D array representing any matrix that fulfills the requirements. It's guaranteed that
at least one matrix that fulfills the requirements exists.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1605
bun fullcheck 1605
```
