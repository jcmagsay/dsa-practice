# 2299. Strong Password Checker II

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/strong-password-checker-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A password is said to be strong if it satisfies all the following criteria:

- It has at least 8 characters.
- It contains at least one lowercase letter.
- It contains at least one uppercase letter.
- It contains at least one digit.
- It contains at least one special character. The special characters are the characters
  in the following string: "!@#$%^&*()-+".
- It does not contain 2 of the same character in adjacent positions (i.e., "aab" violates
  this condition, but "aba" does not).

Given a string password, return true if it is a strong password. Otherwise, return false.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2299
bun fullcheck 2299
```
