# 305. Number of Islands II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/number-of-islands-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an empty 2D binary grid grid of size m x n. The grid represents a map where 0's
represent water and 1's represent land. Initially, all the cells of grid are water cells
(i.e., all the cells are 0's).

We may perform an add land operation which turns the water at position into a land. You are
given an array positions where positions[i] = [ri, ci] is the position (ri, ci) at which we
should operate the ith operation.

Return an array of integers answer where answer[i] is the number of islands after turning
the cell (ri, ci) into a land.

An island is surrounded by water and is formed by connecting adjacent lands horizontally
or vertically. You may assume all four edges of the grid are all surrounded by water.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 305
bun fullcheck 305
```
