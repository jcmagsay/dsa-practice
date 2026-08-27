# 1970. Last Day Where You Can Still Cross

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/last-day-where-you-can-still-cross/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a 1-based binary matrix where 0 represents land and 1 represents water. You are given
integers row and col representing the number of rows and columns in the matrix, respectively.

Initially on day 0, the entire matrix is land. However, each day a new cell becomes flooded
with water. You are given a 1-based 2D array cells, where cells[i] = [ri, ci] represents that
on the ith day, the cell on the rith row and cith column (1-based coordinates) will be covered
with water (i.e., changed to 1).

You want to find the last day that it is possible to walk from the top to the bottom by only
walking on land cells. You can start from any cell in the top row and end at any cell in the
bottom row. You can only travel in the four cardinal directions (left, right, up, and down).

Return the last day where it is possible to walk from the top to the bottom by only walking
on land cells.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1970
bun fullcheck 1970
```
