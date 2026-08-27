# 319. Bulb Switcher

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/bulb-switcher/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n bulbs that are initially off. You first turn on all the bulbs, then you turn
off every second bulb.

On the third round, you toggle every third bulb (turning on if it's off or turning off if
it's on). For the ith round, you toggle every i bulb. For the nth round, you only toggle
the last bulb.

Return the number of bulbs that are on after n rounds.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 319
bun fullcheck 319
```
