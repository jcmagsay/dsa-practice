# 3337. Total Characters in String After Transformations II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/total-characters-in-string-after-transformations-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s consisting of lowercase English letters, an integer t representing
the number of transformations to perform, and an array nums of size 26. In one transformation,
every character in s is replaced according to the following rules:

- Replace s[i] with the next nums[s[i] - 'a'] consecutive characters in the alphabet. For
  example, if s[i] = 'a' and nums[0] = 3, the character 'a' transforms into the next 3
  consecutive characters ahead of it, which results in "bcd".
- The transformation wraps around the alphabet if it exceeds 'z'. For example, if s[i] = 'y'
  and nums[24] = 3, the character 'y' transforms into the next 3 consecutive characters ahead
  of it, which results in "zab".

Return the length of the resulting string after exactly t transformations.

Since the answer may be very large, return it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3337
bun fullcheck 3337
```
