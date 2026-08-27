# 3186. Maximum Total Damage With Spell Casting

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-total-damage-with-spell-casting/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A magician has various spells.

You are given an array power, where each element represents the damage of a spell. Multiple
spells can have the same damage value.

It is a known fact that if a magician decides to cast a spell with a damage of power[i],
they cannot cast any spell with a damage of power[i] - 2, power[i] - 1, power[i] + 1, or
power[i] + 2.

Each spell can be cast only once.

Return the maximum possible total damage that a magician can cast.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3186
bun fullcheck 3186
```
