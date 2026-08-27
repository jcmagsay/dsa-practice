# 1476. Subrectangle Queries

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/subrectangle-queries/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Implement the class SubrectangleQueries which receives a rows x cols rectangle as a matrix
of integers in the constructor and supports two methods:

1. updateSubrectangle(int row1, int col1, int row2, int col2, int newValue)
   - Updates all values with newValue in the subrectangle whose upper left coordinate is
     (row1,col1) and bottom right coordinate is (row2,col2).
2. getValue(int row, int col)

Returns the current value of the coordinate (row,col) from the rectangle.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1476
bun fullcheck 1476
```
