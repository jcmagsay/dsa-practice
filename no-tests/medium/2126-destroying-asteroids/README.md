# 2126. Destroying Asteroids

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/destroying-asteroids/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer mass, which represents the original mass of a planet. You are further
given an integer array asteroids, where asteroids[i] is the mass of the ith asteroid.

You can arrange for the planet to collide with the asteroids in any arbitrary order. If the mass
of the planet is greater than or equal to the mass of the asteroid, the asteroid is destroyed
and the planet gains the mass of the asteroid. Otherwise, the planet is destroyed.

Return true if all asteroids can be destroyed. Otherwise, return false.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2126
bun fullcheck 2126
```
