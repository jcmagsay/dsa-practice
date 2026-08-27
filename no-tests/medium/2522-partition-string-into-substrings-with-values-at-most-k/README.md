# 2522. Partition String Into Substrings With Values at Most K

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/partition-string-into-substrings-with-values-at-most-k/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s consisting of digits from 1 to 9 and an integer k.

A partition of a string s is called good if:

- Each digit of s is part of exactly one substring.
- The value of each substring is less than or equal to k.

Return the minimum number of substrings in a good partition of s. If no good partition of
s exists, return -1.

Note that:

- The value of a string is its result when interpreted as an integer. For example, the value
  of "123" is 123 and the value of "1" is 1.
- A substring is a contiguous sequence of characters within a string.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2522
bun fullcheck 2522
```
