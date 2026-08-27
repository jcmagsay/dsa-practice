# 2814. Minimum Time Takes to Reach Destination Without Drowning

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-time-takes-to-reach-destination-without-drowning/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an n * m 0-indexed grid of string land. Right now, you are standing at the cell
that contains "S", and you want to get to the cell containing "D". There are three other types
of cells in this land:

- ".": These cells are empty.
- "X": These cells are stone.
- "*": These cells are flooded.

At each second, you can move to a cell that shares a side with your current cell (if it exists).
Also, at each second, every empty cell that shares a side with a flooded cell becomes flooded
as well.

There are two problems ahead of your journey:

- You can't step on stone cells.
- You can't step on flooded cells since you will drown (also, you can't step on a cell that will
  be flooded at the same time as you step on it).

Return the minimum time it takes you to reach the destination in seconds, or -1 if it is
impossible.

Note that the destination will never be flooded.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2814
bun fullcheck 2814
```
