# 2437. Number of Valid Clock Times

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/number-of-valid-clock-times/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string of length 5 called time, representing the current time on a digital
clock in the format "hh:mm". The earliest possible time is "00:00" and the latest possible
time is "23:59".

In the string time, the digits represented by the ? symbol are unknown, and must be replaced
with a digit from 0 to 9.

Return an integer answer, the number of valid clock times that can be created by replacing
every ? with a digit from 0 to 9.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2437
bun fullcheck 2437
```
