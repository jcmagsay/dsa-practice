# 822. Card Flipping Game

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/card-flipping-game/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two 0-indexed integer arrays fronts and backs of length n, where the ith card has
the positive integer fronts[i] printed on the front and backs[i] printed on the back. Initially,
each card is placed on a table such that the front number is facing up and the other is facing
down. You may flip over any number of cards (possibly zero).

After flipping the cards, an integer is considered good if it is facing down on some card and
not facing up on any card.

Return the minimum possible good integer after flipping the cards. If there are no good integers,
return 0.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 822
bun fullcheck 822
```
