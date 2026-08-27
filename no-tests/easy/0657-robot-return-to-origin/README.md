# 657. Robot Return to Origin

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/robot-return-to-origin/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a robot starting at the position (0, 0), the origin, on a 2D plane. Given a sequence
of its moves, judge if this robot ends up at (0, 0) after it completes its moves.

You are given a string moves that represents the move sequence of the robot where moves[i]
represents its ith move. Valid moves are 'R' (right), 'L' (left), 'U' (up), and 'D' (down).

Return true if the robot returns to the origin after it finishes all of its moves, or false
otherwise.

Note: The way that the robot is "facing" is irrelevant. 'R' will always make the robot move
to the right once, 'L' will always make it move left, etc. Also, assume that the magnitude
of the robot's movement is the same for each move.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 657
bun fullcheck 657
```
