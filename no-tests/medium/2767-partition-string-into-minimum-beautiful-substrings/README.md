# 2767. Partition String Into Minimum Beautiful Substrings

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/partition-string-into-minimum-beautiful-substrings/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a binary string s, partition the string into one or more substrings such that each
substring is beautiful.

A string is beautiful if:

- It doesn't contain leading zeros.
- It's the binary representation of a number that is a power of 5.

Return the minimum number of substrings in such partition. If it is impossible to partition
the string s into beautiful substrings, return -1.

A substring is a contiguous sequence of characters in a string.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2767
bun fullcheck 2767
```
