# 873. Length of Longest Fibonacci Subsequence

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/length-of-longest-fibonacci-subsequence/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A sequence x1, x2, ..., xn is Fibonacci-like if:

- n >= 3
- xi + xi+1 == xi+2 for all i + 2 <= n

Given a strictly increasing array arr of positive integers forming a sequence, return the length
of the longest Fibonacci-like subsequence of arr. If one does not exist, return 0.

A subsequence is derived from another sequence arr by deleting any number of elements (including
none) from arr, without changing the order of the remaining elements. For example, [3, 5, 8] is
a subsequence of [3, 4, 5, 6, 7, 8].

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 873
bun fullcheck 873
```
