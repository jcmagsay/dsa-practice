# 1271. Hexspeak

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/hexspeak/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A decimal number can be converted to its Hexspeak representation by first converting it to
an uppercase hexadecimal string, then replacing all occurrences of the digit '0' with the
letter 'O', and the digit '1' with the letter 'I'. Such a representation is valid if and
only if it consists only of the letters in the set {'A', 'B', 'C', 'D', 'E', 'F', 'I', 'O'}.

Given a string num representing a decimal integer n, return the Hexspeak representation of
n if it is valid, otherwise return "ERROR".

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1271
bun fullcheck 1271
```
