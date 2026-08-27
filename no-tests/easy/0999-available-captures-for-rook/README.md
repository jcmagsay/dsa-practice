# 999. Available Captures for Rook

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/available-captures-for-rook/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an 8 x 8 matrix representing a chessboard. There is exactly one white rook
represented by 'R', some number of white bishops 'B', and some number of black pawns 'p'.
Empty squares are represented by '.'.

A rook can move any number of squares horizontally or vertically (up, down, left, right)
until it reaches another piece or the edge of the board. A rook is attacking a pawn if it
can move to the pawn's square in one move.

Note: A rook cannot move through other pieces, such as bishops or pawns. This means a rook
cannot attack a pawn if there is another piece blocking the path.

Return the number of pawns the white rook is attacking.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 999
bun fullcheck 999
```
