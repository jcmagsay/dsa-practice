# 2136. Earliest Possible Day of Full Bloom

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/earliest-possible-day-of-full-bloom/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have n flower seeds. Every seed must be planted first before it can begin to grow, then
bloom. Planting a seed takes time and so does the growth of a seed. You are given two 0-indexed
integer arrays plantTime and growTime, of length n each:

- plantTime[i] is the number of full days it takes you to plant the ith seed. Every day, you can
  work on planting exactly one seed. You do not have to work on planting the same seed on
  consecutive days, but the planting of a seed is not complete until you have worked plantTime[i]
  days on planting it in total.
- growTime[i] is the number of full days it takes the ith seed to grow after being completely
  planted. After the last day of its growth, the flower blooms and stays bloomed forever.

From the beginning of day 0, you can plant the seeds in any order.

Return the earliest possible day where all seeds are blooming.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2136
bun fullcheck 2136
```
