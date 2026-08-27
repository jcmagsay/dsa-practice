# 2188. Minimum Time to Finish the Race

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-time-to-finish-the-race/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed 2D integer array tires where tires[i] = [fi, ri] indicates that
the ith tire can finish its xth successive lap in fi * ri(x-1) seconds.

- For example, if fi = 3 and ri = 2, then the tire would finish its 1st lap in 3 seconds,
  its 2nd lap in 3 * 2 = 6 seconds, its 3rd lap in 3 * 22 = 12 seconds, etc.

You are also given an integer changeTime and an integer numLaps.

The race consists of numLaps laps and you may start the race with any tire. You have an
unlimited supply of each tire and after every lap, you may change to any given tire (including
the current tire type) if you wait changeTime seconds.

Return the minimum time to finish the race.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2188
bun fullcheck 2188
```
