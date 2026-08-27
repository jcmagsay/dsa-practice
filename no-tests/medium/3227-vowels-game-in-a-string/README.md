# 3227. Vowels Game in a String

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/vowels-game-in-a-string/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Alice and Bob are playing a game on a string.

You are given a string s, Alice and Bob will take turns playing the following game where
Alice starts first:

- On Alice's turn, she has to remove any non-empty substring from s that contains an odd
  number of vowels.
- On Bob's turn, he has to remove any non-empty substring from s that contains an even
  number of vowels.

The first player who cannot make a move on their turn loses the game. We assume that both
Alice and Bob play optimally.

Return true if Alice wins the game, and false otherwise.

The English vowels are: a, e, i, o, and u.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3227
bun fullcheck 3227
```
