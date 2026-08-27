# 1210. Minimum Moves to Reach Target with Rotations

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-moves-to-reach-target-with-rotations/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

In an n*n grid, there is a snake that spans 2 cells and starts moving from the top left corner
at (0, 0) and (0, 1). The grid has empty cells represented by zeros and blocked cells represented
by ones. The snake wants to reach the lower right corner at (n-1, n-2) and (n-1, n-1).

In one move the snake can:

- Move one cell to the right if there are no blocked cells there. This move keeps the
  horizontal/vertical position of the snake as it is.
- Move down one cell if there are no blocked cells there. This move keeps the horizontal/vertical
  position of the snake as it is.
- Rotate clockwise if it's in a horizontal position and the two cells under it are both empty.
  In that case the snake moves from (r, c) and (r, c+1) to (r, c) and (r+1, c).
- Rotate counterclockwise if it's in a vertical position and the two cells to its right are both
  empty. In that case the snake moves from (r, c) and (r+1, c) to (r, c) and (r, c+1).

Return the minimum number of moves to reach the target.

If there is no way to reach the target, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1210
bun fullcheck 1210
```
