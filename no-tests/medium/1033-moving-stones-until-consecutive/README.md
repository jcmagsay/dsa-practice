# 1033. Moving Stones Until Consecutive

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/moving-stones-until-consecutive/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are three stones in different positions on the X-axis. You are given three integers a, b,
and c, the positions of the stones.

In one move, you pick up a stone at an endpoint (i.e., either the lowest or highest position
stone), and move it to an unoccupied position between those endpoints. Formally, let's say the
stones are currently at positions x, y, and z with x < y < z. You pick up the stone at either
position x or position z, and move that stone to an integer position k, with x < k < z and
k != y.

The game ends when you cannot make any more moves (i.e., the stones are in three consecutive
positions).

Return an integer array answer of length 2 where:

- answer[0] is the minimum number of moves you can play, and
- answer[1] is the maximum number of moves you can play.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1033
bun fullcheck 1033
```
