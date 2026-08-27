# 2214. Minimum Health to Beat Game

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-health-to-beat-game/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are playing a game that has n levels numbered from 0 to n - 1. You are given a 0-indexed
integer array damage where damage[i] is the amount of health you will lose to complete the
ith level.

You are also given an integer armor. You may use your armor ability at most once during the
game on any level which will protect you from at most armor damage.

You must complete the levels in order and your health must be greater than 0 at all times to
beat the game.

Return the minimum health you need to start with to beat the game.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2214
bun fullcheck 2214
```
