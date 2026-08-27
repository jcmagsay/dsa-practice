# 555. Split Concatenated Strings

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/split-concatenated-strings/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of strings strs. You could concatenate these strings together into a
loop, where for each string, you could choose to reverse it or not. Among all the possible loops

Return the lexicographically largest string after cutting the loop, which will make the looped
string into a regular one.

Specifically, to find the lexicographically largest string, you need to experience two phases:

1. Concatenate all the strings into a loop, where you can reverse some strings or not and connect
   them in the same order as given.
2. Cut and make one breakpoint in any place of the loop, which will make the looped string into
   a regular one starting from the character at the cutpoint.

And your job is to find the lexicographically largest one among all the possible regular strings.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 555
bun fullcheck 555
```
