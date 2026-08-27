# 3494. Find the Minimum Amount of Time to Brew Potions

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-the-minimum-amount-of-time-to-brew-potions/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two integer arrays, skill and mana, of length n and m, respectively.

In a laboratory, n wizards must brew m potions in order. Each potion has a mana capacity
mana[j] and must pass through all the wizards sequentially to be brewed properly. The
time taken by the ith wizard on the jth potion is timeij = skill[i] * mana[j].

Since the brewing process is delicate, a potion must be passed to the next wizard
immediately after the current wizard completes their work. This means the timing must
be synchronized so that each wizard begins working on a potion exactly when it arrives.

Return the minimum amount of time required for the potions to be brewed properly.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3494
bun fullcheck 3494
```
