# 2511. Maximum Enemy Forts That Can Be Captured

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/maximum-enemy-forts-that-can-be-captured/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array forts of length n representing the positions of
several forts. forts[i] can be -1, 0, or 1 where:

- -1 represents there is no fort at the ith position.
- 0 indicates there is an enemy fort at the ith position.
- 1 indicates the fort at the ith the position is under your command.

Now you have decided to move your army from one of your forts at position i to an empty
position j such that:

- 0 <= i, j <= n - 1
- The army travels over enemy forts only. Formally, for all k where min(i,j) < k < max(i,j),
  forts[k] == 0.

While moving the army, all the enemy forts that come in the way are captured.

Return the maximum number of enemy forts that can be captured. In case it is impossible to
move your army, or you do not have any fort under your command, return 0.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2511
bun fullcheck 2511
```
