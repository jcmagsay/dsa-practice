# 1003. Check If Word Is Valid After Substitutions

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/check-if-word-is-valid-after-substitutions/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a string s, determine if it is valid.

A string s is valid if, starting with an empty string t = "", you can transform t into s after
performing the following operation any number of times:

- Insert string "abc" into any position in t. More formally, t becomes tleft + "abc" + tright,
  where t == tleft + tright. Note that tleft and tright may be empty.

Return true if s is a valid string, otherwise, return false.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1003
bun fullcheck 1003
```
