# 1625. Lexicographically Smallest String After Applying Operations

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/lexicographically-smallest-string-after-applying-operations/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s of even length consisting of digits from 0 to 9, and two integers a
and b.

You can apply either of the following two operations any number of times and in any order on s:

- Add a to all odd indices of s (0-indexed). Digits post 9 are cycled back to 0. For example,
  if s = "3456" and a = 5, s becomes "3951".
- Rotate s to the right by b positions. For example, if s = "3456" and b = 1, s becomes "6345".

Return the lexicographically smallest string you can obtain by applying the above operations any
number of times on s.

A string a is lexicographically smaller than a string b (of the same length) if in the first
position where a and b differ, string a has a letter that appears earlier in the alphabet than
the corresponding letter in b. For example, "0158" is lexicographically smaller than "0190"
because the first position they differ is at the third letter, and '5' comes before '9'.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1625
bun fullcheck 1625
```
