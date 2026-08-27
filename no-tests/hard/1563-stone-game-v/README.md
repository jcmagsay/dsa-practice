# 1563. Stone Game V

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/stone-game-v/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are several stones arranged in a row, and each stone has an associated value which
is an integer given in the array stoneValue.

In each round of the game, Alice divides the row into two non-empty rows (i.e. left row and
right row), then Bob calculates the value of each row which is the sum of the values of all
the stones in this row. Bob throws away the row which has the maximum value, and Alice's
score increases by the value of the remaining row. If the value of the two rows are equal,
Bob lets Alice decide which row will be thrown away. The next round starts with the remaining
row.

The game ends when there is only one stone remaining. Alice's is initially zero.

Return the maximum score that Alice can obtain.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1563
bun fullcheck 1563
```
