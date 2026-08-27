# 874. Walking Robot Simulation

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/walking-robot-simulation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A robot on an infinite XY-plane starts at point (0, 0) facing north. The robot receives an array
of integers commands, which represents a sequence of moves that it needs to execute. There are
only three possible types of instructions the robot can receive:

- -2: Turn left 90 degrees.
- -1: Turn right 90 degrees.
- 1 <= k <= 9: Move forward k units, one unit at a time.

Some of the grid squares are obstacles. The ith obstacle is at grid point
obstacles[i] = (xi, yi). If the robot runs into an obstacle, it will stay in its current location
(on the block adjacent to the obstacle) and move onto the next command.

Return the maximum squared Euclidean distance that the robot reaches at any point in its path
(i.e. if the distance is 5, return 25).

Note:

- There can be an obstacle at (0, 0). If this happens, the robot will ignore the obstacle until
  it has moved off the origin. However, it will be unable to return to (0, 0) due to the
  obstacle.
- North means +Y direction.
- East means +X direction.
- South means -Y direction.
- West means -X direction.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 874
bun fullcheck 874
```
