# 1763. Longest Nice Substring

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/longest-nice-substring/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A string s is nice if, for every letter of the alphabet that s contains, it appears both
in uppercase and lowercase. For example, "abABB" is nice because 'A' and 'a' appear,
and 'B' and 'b' appear. However, "abA" is not because 'b' appears, but 'B' does not.

Given a string s, return the longest substring of s that is nice. If there are multiple,
return the substring of the earliest occurrence. If there are none, return an empty string.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1763
bun fullcheck 1763
```
