# 1244. Design A Leaderboard

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/design-a-leaderboard/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Design a Leaderboard class, which has 3 functions:

- addScore(playerId, score): Update the leaderboard by adding score to the given player's
  score. If there is no player with such id in the leaderboard, add him to the leaderboard
  with the given score.
- top(K): Return the score sum of the top K players.
- reset(playerId): Reset the score of the player with the given id to 0 (in other words
  erase it from the leaderboard). It is guaranteed that the player was added to the leaderboard
  before calling this function.

Initially, the leaderboard is empty.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1244
bun fullcheck 1244
```
