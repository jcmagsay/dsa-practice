# 1223. Dice Roll Simulation

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/dice-roll-simulation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A die simulator generates a random number from 1 to 6 for each roll. You introduced a constraint
to the generator such that it cannot roll the number i more than rollMax[i] (1-indexed)
consecutive times.

Given an array of integers rollMax and an integer n, return the number of distinct sequences
that can be obtained with exact n rolls. Since the answer may be too large, return it modulo
1e9 + 7.

Two sequences are considered different if at least one element differs from each other.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1223
bun fullcheck 1223
```
