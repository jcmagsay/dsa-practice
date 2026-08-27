# 481. Magical String

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/magical-string/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A magical string s consists of only '1' and '2' and obeys the following rules:

- The string s is magical because concatenating the number of contiguous occurrences of
  characters '1' and '2' generates the string s itself.
- The first few elements of s is s = "1221121221221121122……". If we group the consecutive
  1's and 2's in s, it will be "1 22 11 2 1 22 1 22 11 2 11 22 ......" and the occurrences
  of 1's or 2's in each group are "1 2 2 1 1 2 1 2 2 1 2 2 ......". You can see that the
  occurrence sequence is s itself.

Given an integer n, return the number of 1's in the first n number in the magical string s.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 481
bun fullcheck 481
```
