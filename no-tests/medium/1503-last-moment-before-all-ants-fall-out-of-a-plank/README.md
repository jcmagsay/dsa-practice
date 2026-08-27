# 1503. Last Moment Before All Ants Fall Out of a Plank

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/last-moment-before-all-ants-fall-out-of-a-plank/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

We have a wooden plank of the length n units. Some ants are walking on the plank, each ant moves
with a speed of 1 unit per second. Some of the ants move to the left, the other move to the
right.

When two ants moving in two different directions meet at some point, they change their directions
and continue moving again. Assume changing directions does not take any additional time.

When an ant reaches one end of the plank at a time t, it falls out of the plank immediately.

Given an integer n and two integer arrays left and right, the positions of the ants moving to the
left and the right, return the moment when the last ant(s) fall out of the plank.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1503
bun fullcheck 1503
```
