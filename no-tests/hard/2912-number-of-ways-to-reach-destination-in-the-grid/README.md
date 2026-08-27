# 2912. Number of Ways to Reach Destination in the Grid

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/number-of-ways-to-reach-destination-in-the-grid/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two integers n and m which represent the size of a 1-indexed grid. You are
also given an integer k, a 1-indexed integer array source and a 1-indexed integer array
dest, where source and dest are in the form [x, y] representing a cell on the given grid.

You can move through the grid in the following way:

- You can go from cell [x1, y1] to cell [x2, y2] if either x1 == x2 or y1 == y2.
- Note that you can't move to the cell you are already in e.g. x1 == x2 and y1 == y2.

Return the number of ways you can reach dest from source by moving through the grid exactly
k times.

Since the answer may be very large, return it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2912
bun fullcheck 2912
```
