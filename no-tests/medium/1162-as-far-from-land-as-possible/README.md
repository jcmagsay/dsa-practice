# 1162. As Far from Land as Possible

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/as-far-from-land-as-possible/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an n x n grid containing only values 0 and 1, where 0 represents water and 1 represents
land, find a water cell such that its distance to the nearest land cell is maximized, and return
the distance. If no land or water exists in the grid, return -1.

The distance used in this problem is the Manhattan distance: the distance between two cells
(x0, y0) and (x1, y1) is |x0 - x1| + |y0 - y1|.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1162
bun fullcheck 1162
```
