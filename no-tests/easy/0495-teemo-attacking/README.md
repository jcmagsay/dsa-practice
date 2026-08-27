# 495. Teemo Attacking

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/teemo-attacking/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Our hero Teemo is attacking an enemy Ashe with poison attacks! When Teemo attacks Ashe, Ashe gets
poisoned for a exactly duration seconds. More formally, an attack at second t will mean Ashe is
poisoned during the inclusive time interval [t, t + duration - 1]. If Teemo attacks again before
the poison effect ends, the timer for it is reset, and the poison effect will end duration
seconds after the new attack.

You are given a non-decreasing integer array timeSeries, where timeSeries[i] denotes that Teemo
attacks Ashe at second timeSeries[i], and an integer duration.

Return the total number of seconds that Ashe is poisoned.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 495
bun fullcheck 495
```
