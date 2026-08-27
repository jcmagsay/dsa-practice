# 1908. Game of Nim

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/game-of-nim/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Alice and Bob take turns playing a game with Alice starting first.

In this game, there are n piles of stones. On each player's turn, the player should remove
any positive number of stones from a non-empty pile of his or her choice. The first player
who cannot make a move loses, and the other player wins.

Given an integer array piles, where piles[i] is the number of stones in the ith pile, return
true if Alice wins, or false if Bob wins.

Both Alice and Bob play optimally.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1908
bun fullcheck 1908
```
