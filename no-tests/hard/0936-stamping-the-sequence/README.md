# 936. Stamping The Sequence

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/stamping-the-sequence/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two strings stamp and target. Initially, there is a string s of length
target.length with all s[i] == '?'.

In one turn, you can place stamp over s and replace every letter in the s with the
corresponding letter from stamp.

For example, if stamp = "abc" and target = "abcba", then s is "?????" initially.
In one turn you can:

- place stamp at index 0 of s to obtain "abc??",
- place stamp at index 1 of s to obtain "?abc?", or
- place stamp at index 2 of s to obtain "??abc".

Note that stamp must be fully contained in the boundaries of s in order to stamp
(i.e., you cannot place stamp at index 3 of s).

We want to convert s to target using at most 10 * target.length turns.

Return an array of the index of the left-most letter being stamped at each turn. If we
cannot obtain target from s within 10 * target.length turns, return an empty array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 936
bun fullcheck 936
```
