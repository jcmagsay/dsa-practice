# 1406. Stone Game III

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/stone-game-iii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Alice and Bob continue their games with piles of stones. There are several stones arranged
in a row, and each stone has an associated value which is an integer given in the array
stoneValue.

Alice and Bob take turns, with Alice starting first. On each player's turn, that player can
take 1, 2, or 3 stones from the first remaining stones in the row.

The score of each player is the sum of the values of the stones taken. The score of each
player is 0 initially.

The objective of the game is to end with the highest score, and the winner is the player
with the highest score and there could be a tie. The game continues until all the stones
have been taken.

Assume Alice and Bob play optimally.

Return "Alice" if Alice will win, "Bob" if Bob will win, or "Tie" if they will end the game
with the same score.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1406
bun fullcheck 1406
```
