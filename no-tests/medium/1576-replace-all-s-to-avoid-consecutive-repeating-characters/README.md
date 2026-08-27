# 1576. Replace All ?'s to Avoid Consecutive Repeating Characters

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/replace-all-s-to-avoid-consecutive-repeating-characters/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a string s containing only lowercase English letters and the '?' character, convert all
the '?' characters into lowercase letters such that the final string does not contain any
consecutive repeating characters. You cannot modify the non '?' characters.

It is guaranteed that there are no consecutive repeating characters in the given string except
for '?'.

Return the final string after all the conversions (possibly zero) have been made. If there is
more than one solution, return any of them. It can be shown that an answer is always possible
with the given constraints.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1576
bun fullcheck 1576
```
