# 2503. Maximum Number of Points From Grid Queries

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-number-of-points-from-grid-queries/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an m x n integer matrix grid and an array queries of size k.

Find an array answer of size k such that for each integer queries[i] you start in the top left
cell of the matrix and repeat the following process:

- If queries[i] is strictly greater than the value of the current cell that you are in, then
  you get one point if it is your first time visiting this cell, and you can move to any adjacent
  cell in all 4 directions: up, down, left, and right.
- Otherwise, you do not get any points, and you end this process.

After the process, answer[i] is the maximum number of points you can get. Note that for each
query you are allowed to visit the same cell multiple times.

Return the resulting array answer.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2503
bun fullcheck 2503
```
