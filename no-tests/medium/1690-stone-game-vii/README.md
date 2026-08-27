# 1690. Stone Game VII

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/stone-game-vii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Alice and Bob take turns playing a game, with Alice starting first.

There are n stones arranged in a row. On each player's turn, they can remove either the leftmost
stone or the rightmost stone from the row and receive points equal to the sum of the remaining
stones' values in the row. The winner is the one with the higher score when there are no stones
left to remove.

Bob found that he will always lose this game (poor Bob, he always loses), so he decided to
minimize the score's difference. Alice's goal is to maximize the difference in the score.

Given an array of integers stones where stones[i] represents the value of the ith stone from
the left, return the difference in Alice and Bob's score if they both play optimally.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1690
bun fullcheck 1690
```
