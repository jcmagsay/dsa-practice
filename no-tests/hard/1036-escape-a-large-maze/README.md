# 1036. Escape a Large Maze

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/escape-a-large-maze/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a 1 million by 1 million grid on an XY-plane, and the coordinates of each grid
square are (x, y).

We start at the source = [sx, sy] square and want to reach the target = [tx, ty] square.
There is also an array of blocked squares, where each blocked[i] = [xi, yi] represents
a blocked square with coordinates (xi, yi).

Each move, we can walk one square north, east, south, or west if the square is not in
the array of blocked squares. We are also not allowed to walk outside of the grid.

Return true if and only if it is possible to reach the target square from the source
square through a sequence of valid moves.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1036
bun fullcheck 1036
```
