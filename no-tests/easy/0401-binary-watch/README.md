# 401. Binary Watch

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/binary-watch/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A binary watch has 4 LEDs on the top to represent the hours (0-11), and 6 LEDs on the bottom
to represent the minutes (0-59). Each LED represents a zero or one, with the least significant
bit on the right.

- For example, the below binary watch reads "4:51".
  Given an integer turnedOn which represents the number of LEDs that are currently on (ignoring
  the PM), return all possible times the watch could represent. You may return the answer in
  any order.
  The hour must not contain a leading zero.
- For example, "01:00" is not valid. It should be "1:00".
  The minute must consist of two digits and may contain a leading zero.
- For example, "10:2" is not valid. It should be "10:02".

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 401
bun fullcheck 401
```
