# 3335. Total Characters in String After Transformations I

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/total-characters-in-string-after-transformations-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s and an integer t, representing the number of transformations to
perform. In one transformation, every character in s is replaced according to the following
rules:

- If the character is 'z', replace it with the string "ab".
- Otherwise, replace it with the next character in the alphabet. For example, 'a' is replaced
  with 'b', 'b' is replaced with 'c', and so on.

Return the length of the resulting string after exactly t transformations.

Since the answer may be very large, return it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3335
bun fullcheck 3335
```
