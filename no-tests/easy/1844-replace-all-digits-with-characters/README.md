# 1844. Replace All Digits with Characters

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/replace-all-digits-with-characters/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed string s that has lowercase English letters in its even indices and
digits in its odd indices.

You must perform an operation shift(c, x), where c is a character and x is a digit, that returns
the xth character after c.

- For example, shift('a', 5) = 'f' and shift('x', 0) = 'x'.

For every odd index i, you want to replace the digit s[i] with the result of the
shift(s[i-1], s[i]) operation.

Return s after replacing all digits. It is guaranteed that shift(s[i-1], s[i]) will never
exceed 'z'.

Note that shift(c, x) is not a preloaded function, but an operation to be implemented as part
of the solution.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1844
bun fullcheck 1844
```
