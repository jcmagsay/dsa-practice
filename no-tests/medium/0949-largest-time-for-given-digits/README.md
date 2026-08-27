# 949. Largest Time for Given Digits

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/largest-time-for-given-digits/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array arr of 4 digits, find the latest 24-hour time that can be made using
each digit exactly once.

24-hour times are formatted as "HH:MM", where HH is between 00 and 23, and MM is between
00 and 59. The earliest 24-hour time is 00:00, and the latest is 23:59.

Return the latest 24-hour time in "HH:MM" format. If no valid time can be made, return
an empty string.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 949
bun fullcheck 949
```
