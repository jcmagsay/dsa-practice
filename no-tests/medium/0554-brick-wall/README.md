# 554. Brick Wall

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/brick-wall/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a rectangular brick wall in front of you with n rows of bricks. The ith row has
some number of bricks each of the same height (i.e., one unit) but they can be of different
widths. The total width of each row is the same.

Draw a vertical line from the top to the bottom and cross the least bricks. If your line
goes through the edge of a brick, then the brick is not considered as crossed. You cannot
draw a line just along one of the two vertical edges of the wall, in which case the line
will obviously cross no bricks.

Given the 2D array wall that contains the information about the wall, return the minimum
number of crossed bricks after drawing such a vertical line.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 554
bun fullcheck 554
```
