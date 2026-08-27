# 2410. Maximum Matching of Players With Trainers

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-matching-of-players-with-trainers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array players, where players[i] represents the ability of
the ith player. You are also given a 0-indexed integer array trainers, where trainers[j]
represents the training capacity of the jth trainer.

The ith player can match with the jth trainer if the player's ability is less than or equal
to the trainer's training capacity. Additionally, the ith player can be matched with at most
one trainer, and the jth trainer can be matched with at most one player.

Return the maximum number of matchings between players and trainers that satisfy these
conditions.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2410
bun fullcheck 2410
```
