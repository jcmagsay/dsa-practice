# 1686. Stone Game VI

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/stone-game-vi/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Alice and Bob take turns playing a game, with Alice starting first.

There are n stones in a pile. On each player's turn, they can remove a stone from the pile and
receive points based on the stone's value. Alice and Bob may value the stones differently.

You are given two integer arrays of length n, aliceValues and bobValues. Each aliceValues[i]
and bobValues[i] represents how Alice and Bob, respectively, value the ith stone.

The winner is the person with the most points after all the stones are chosen. If both players
have the same amount of points, the game results in a draw. Both players will play optimally.
Both players know the other's values.

Determine the result of the game, and:

- If Alice wins, return 1.
- If Bob wins, return -1.
- If the game results in a draw, return 0.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1686
bun fullcheck 1686
```
