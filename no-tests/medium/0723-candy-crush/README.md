# 723. Candy Crush

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/candy-crush/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

This question is about implementing a basic elimination algorithm for Candy Crush.

Given an m x n integer array board representing the grid of candy where board[i][j] represents
the type of candy. A value of board[i][j] == 0 represents that the cell is empty.

The given board represents the state of the game following the player's move. Now, you need to
restore the board to a stable state by crushing candies according to the following rules:

- If three or more candies of the same type are adjacent vertically or horizontally, crush them
  all at the same time - these positions become empty.
- After crushing all candies simultaneously, if an empty space on the board has candies on top
  of itself, then these candies will drop until they hit a candy or bottom at the same time.
  No new candies will drop outside the top boundary.
- After the above steps, there may exist more candies that can be crushed. If so, you need to
  repeat the above steps.
- If there does not exist more candies that can be crushed (i.e., the board is stable), then
  return the current board.

You need to perform the above rules until the board becomes stable, then return the stable board.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 723
bun fullcheck 723
```
