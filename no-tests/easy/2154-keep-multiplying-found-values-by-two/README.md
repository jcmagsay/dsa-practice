# 2154. Keep Multiplying Found Values by Two

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/keep-multiplying-found-values-by-two/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of integers nums. You are also given an integer original which
is the first number that needs to be searched for in nums.

You then do the following steps:
If original is found in nums, multiply it by two (i.e., set original = 2 * original).
Otherwise, stop the process.
Repeat this process with the new number as long as you keep finding the number.
Return the final value of original.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2154
bun fullcheck 2154
```
