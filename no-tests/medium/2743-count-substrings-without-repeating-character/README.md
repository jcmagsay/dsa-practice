# 2743. Count Substrings Without Repeating Character

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-substrings-without-repeating-character/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s consisting only of lowercase English letters. We call a substring
special if it contains no character which has occurred at least twice (in other words, it
does not contain a repeating character). Your task is to count the number of special
substrings. For example, in the string "pop", the substring "po" is a special substring,
however, "pop" is not special (since 'p' has occurred twice).

Return the number of special substrings.

A substring is a contiguous sequence of characters within a string. For example, "abc" is
a substring of "abcd", but "acd" is not.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2743
bun fullcheck 2743
```
