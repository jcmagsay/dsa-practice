# 419. Battleships in a Board

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/battleships-in-a-board/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an m x n matrix board where each cell is a battleship 'X' or empty '.', return the
number of the battleships on board.

Battleships can only be placed horizontally or vertically on board. In other words, they
can only be made of the shape 1 x k (1 row, k columns) or k x 1 (k rows, 1 column), where
k can be of any size. At least one horizontal or vertical cell separates between two
battleships (i.e., there are no adjacent battleships).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 419
bun fullcheck 419
```
