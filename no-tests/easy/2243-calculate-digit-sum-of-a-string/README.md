# 2243. Calculate Digit Sum of a String

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/calculate-digit-sum-of-a-string/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s consisting of digits and an integer k.

A round can be completed if the length of s is greater than k. In one round, do the following:

1. Divide s into consecutive groups of size k such that the first k characters are in the first
   group, the next k characters are in the second group, and so on. Note that the size of the
   last group can be smaller than k.
2. Replace each group of s with a string representing the sum of all its digits. For example,
   "346" is replaced with "13" because 3 + 4 + 6 = 13.
3. Merge consecutive groups together to form a new string. If the length of the string is greater
   than k, repeat from step 1.

Return s after all rounds have been completed.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2243
bun fullcheck 2243
```
