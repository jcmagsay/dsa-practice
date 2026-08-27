# 3223. Minimum Length of String After Operations

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-length-of-string-after-operations/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s.

You can perform the following process on s any number of times:

- Choose an index i in the string such that there is at least one character to the left of
  index i that is equal to s[i], and at least one character to the right that is also equal
  to s[i].
- Delete the closest character to the left of index i that is equal to s[i].
- Delete the closest character to the right of index i that is equal to s[i].

Return the minimum length of the final string s that you can achieve.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3223
bun fullcheck 3223
```
