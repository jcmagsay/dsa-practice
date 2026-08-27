# 420. Strong Password Checker

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/strong-password-checker/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A password is considered strong if the below conditions are all met:

- It has at least 6 characters and at most 20 characters.
- It contains at least one lowercase letter, at least one uppercase letter, and at
  least one digit.
- It does not contain three repeating characters in a row (i.e., "Baaabb0" is weak,
  but "Baaba0" is strong).

Given a string password, return the minimum number of steps required to make password
strong. if password is already strong, return 0.

In one step, you can:

- Insert one character to password,
- Delete one character from password, or
- Replace one character of password with another character.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 420
bun fullcheck 420
```
