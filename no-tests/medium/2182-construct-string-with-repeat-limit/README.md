# 2182. Construct String With Repeat Limit

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/construct-string-with-repeat-limit/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s and an integer repeatLimit. Construct a new string
repeatLimitedString using the characters of s such that no letter appears more than
repeatLimit times in a row. You do not have to use all characters from s.

Return the lexicographically largest repeatLimitedString possible.

A string a is lexicographically larger than a string b if in the first position where
a and b differ, string a has a letter that appears later in the alphabet than the
corresponding letter in b. If the first min(a.length, b.length) characters do not differ,
then the longer string is the lexicographically larger one.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2182
bun fullcheck 2182
```
