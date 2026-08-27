# 2403. Minimum Time to Kill All Monsters

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-time-to-kill-all-monsters/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array power where power[i] is the power of the ith monster.

You start with 0 mana points, and each day you increase your mana points by gain where gain
initially is equal to 1.

Each day, after gaining gain mana, you can defeat a monster if your mana points are greater
than or equal to the power of that monster. When you defeat a monster:

- your mana points will be reset to 0, and
- the value of gain increases by 1.

Return the minimum number of days needed to defeat all the monsters.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2403
bun fullcheck 2403
```
