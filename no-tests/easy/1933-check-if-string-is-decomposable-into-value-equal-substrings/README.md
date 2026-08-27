# 1933. Check if String Is Decomposable Into Value-Equal Substrings

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/check-if-string-is-decomposable-into-value-equal-substrings/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A value-equal string is a string where all characters are the same.

- For example, "1111" and "33" are value-equal strings.
- In contrast, "123" is not a value-equal string.

Given a digit string s, decompose the string into some number of consecutive value-equal
substrings where exactly one substring has a length of 2 and the remaining substrings
have a length of 3.

Return true if you can decompose s according to the above rules. Otherwise, return false.

A substring is a contiguous sequence of characters in a string.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1933
bun fullcheck 1933
```
