# 3088. Make String Anti-palindrome

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/make-string-anti-palindrome/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

We call a string s of even length n an anti-palindrome if for each index
0 <= i < n, s[i] != s[n - i - 1].

Given a string s, your task is to make s an anti-palindrome by doing any number of
operations (including zero).

In one operation, you can select two characters from s and swap them.

Return the resulting string. If multiple strings meet the conditions, return the
lexicographically smallest one. If it can't be made into an anti-palindrome, return "-1".

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3088
bun fullcheck 3088
```
