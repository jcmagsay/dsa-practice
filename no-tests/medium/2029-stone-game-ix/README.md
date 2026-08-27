# 2029. Stone Game IX

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/stone-game-ix/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Alice and Bob continue their games with stones. There is a row of n stones, and each stone has
an associated value. You are given an integer array stones, where stones[i] is the value of the
ith stone.

Alice and Bob take turns, with Alice starting first. On each turn, the player may remove any
stone from stones. The player who removes a stone loses if the sum of the values of all
removed stones is divisible by 3. Bob will win automatically if there are no remaining stones
(even if it is Alice's turn).

Assuming both players play optimally, return true if Alice wins and false if Bob wins.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2029
bun fullcheck 2029
```
