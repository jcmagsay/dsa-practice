# 488. Zuma Game

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/zuma-game/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are playing a variation of the game Zuma.

In this variation of Zuma, there is a single row of colored balls on a board, where each ball
can be colored red 'R', yellow 'Y', blue 'B', green 'G', or white 'W'. You also have several
colored balls in your hand.

Your goal is to clear all of the balls from the board. On each turn:

- Pick any ball from your hand and insert it in between two balls in the row or on either end
  of the row.
- If there is a group of three or more consecutive balls of the same color, remove the group of
  balls from the board.
  - If this removal causes more groups of three or more of the same color to form, then continue
    removing each group until there are none left.
- If there are no more balls on the board, then you win the game.
- Repeat this process until you either win or do not have any more balls in your hand.

Given a string board, representing the row of balls on the board, and a string hand, representing
the balls in your hand, return the minimum number of balls you have to insert to clear all the
balls from the board. If you cannot clear all the balls from the board using the balls in your
hand, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 488
bun fullcheck 488
```
