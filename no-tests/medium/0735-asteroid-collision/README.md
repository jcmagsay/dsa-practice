# 735. Asteroid Collision

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/asteroid-collision/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

We are given an array asteroids of integers representing asteroids in a row. The indices
of the asteriod in the array represent their relative position in space.

For each asteroid, the absolute value represents its size, and the sign represents its
direction (positive meaning right, negative meaning left). Each asteroid moves at the
same speed.

Find out the state of the asteroids after all collisions. If two asteroids meet, the
smaller one will explode. If both are the same size, both will explode. Two asteroids
moving in the same direction will never meet.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 735
bun fullcheck 735
```
