# 2697. Lexicographically Smallest Palindrome

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/lexicographically-smallest-palindrome/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s consisting of lowercase English letters, and you are allowed to
perform operations on it. In one operation, you can replace a character in s with another
lowercase English letter.

Your task is to make s a palindrome with the minimum number of operations possible. If there
are multiple palindromes that can be made using the minimum number of operations, make the
lexicographically smallest one.

A string a is lexicographically smaller than a string b (of the same length) if in the first
position where a and b differ, string a has a letter that appears earlier in the alphabet
than the corresponding letter in b.

Return the resulting palindrome string.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2697
bun fullcheck 2697
```
