# 1794. Count Pairs of Equal Substrings With Minimum Difference

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-pairs-of-equal-substrings-with-minimum-difference/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two strings firstString and secondString that are 0-indexed and consist only
of lowercase English letters. Count the number of index quadruples (i,j,a,b) that satisfy
the following conditions:

- 0 <= i <= j < firstString.length
- 0 <= a <= b < secondString.length
- The substring of firstString that starts at the ith character and ends at the jth character
  (inclusive) is equal to the substring of secondString that starts at the ath character and
  ends at the bth character (inclusive).
- j - a is the minimum possible value among all quadruples that satisfy the previous conditions.

Return the number of such quadruples.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1794
bun fullcheck 1794
```
