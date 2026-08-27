# 3445. Maximum Difference Between Even and Odd Frequency II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s and an integer k. Your task is to find the maximum difference between
the frequency of two characters, freq[a] - freq[b], in a substring subs of s, such that:

- subs has a size of at least k.
- Character a has an odd frequency in subs.
- Character b has an even frequency in subs.

Return the maximum difference.

Note that subs can contain more than 2 distinct characters.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3445
bun fullcheck 3445
```
