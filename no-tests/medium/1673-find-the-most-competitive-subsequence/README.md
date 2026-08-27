# 1673. Find the Most Competitive Subsequence

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-the-most-competitive-subsequence/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer array nums and a positive integer k, return the most competitive subsequence
of nums of size k.

An array's subsequence is a resulting sequence obtained by erasing some (possibly zero) elements
from the array.

We define that a subsequence a is more competitive than a subsequence b (of the same length) if
in the first position where a and b differ, subsequence a has a number less than the
corresponding number in b. For example, [1,3,4] is more competitive than [1,3,5] because the
first position they differ is at the final number, and 4 is less than 5.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1673
bun fullcheck 1673
```
