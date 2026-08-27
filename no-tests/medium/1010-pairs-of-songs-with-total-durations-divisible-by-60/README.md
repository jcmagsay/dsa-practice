# 1010. Pairs of Songs With Total Durations Divisible by 60

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/pairs-of-songs-with-total-durations-divisible-by-60/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a list of songs where the ith song has a duration of time[i] seconds.

Return the number of pairs of songs for which their total duration in seconds is
divisible by 60. Formally, we want the number of indices i, j such that i < j with
(time[i] + time[j]) % 60 == 0.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1010
bun fullcheck 1010
```
