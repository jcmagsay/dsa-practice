# 880. Decoded String at Index

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/decoded-string-at-index/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an encoded string s. To decode the string to a tape, the encoded string is read
one character at a time and the following steps are taken:

- If the character read is a letter, that letter is written onto the tape.
- If the character read is a digit d, the entire current tape is repeatedly written d - 1
  more times in total.

Given an integer k, return the kth letter (1-indexed) in the decoded string.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 880
bun fullcheck 880
```
