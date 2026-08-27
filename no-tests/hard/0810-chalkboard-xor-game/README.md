# 810. Chalkboard XOR Game

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/chalkboard-xor-game/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of integers nums represents the numbers written on a chalkboard.

Alice and Bob take turns erasing exactly one number from the chalkboard, with Alice starting
first. If erasing a number causes the bitwise XOR of all the elements of the chalkboard to
become 0, then that player loses. The bitwise XOR of one element is that element itself, and
the bitwise XOR of no elements is 0.

Also, if any player starts their turn with the bitwise XOR of all the elements of the chalkboard
equal to 0, then that player wins.

Return true if and only if Alice wins the game, assuming both players play optimally.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 810
bun fullcheck 810
```
