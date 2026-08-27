# 2543. Check if Point Is Reachable

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/check-if-point-is-reachable/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There exists an infinitely large grid. You are currently at point (1, 1), and you need
to reach the point (targetX, targetY) using a finite number of steps.

In one step, you can move from point (x, y) to any one of the following points:

- (x, y - x)
- (x - y, y)
- (2 * x, y)
- (x, 2 * y)

Given two integers targetX and targetY representing the X-coordinate and Y-coordinate of
your final position, return true if you can reach the point from (1, 1) using some number
of steps, and false otherwise.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2543
bun fullcheck 2543
```
