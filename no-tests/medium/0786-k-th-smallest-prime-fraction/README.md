# 786. K-th Smallest Prime Fraction

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/k-th-smallest-prime-fraction/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a sorted integer array arr containing 1 and prime numbers, where all the integers
of arr are unique. You are also given an integer k.

For every i and j where 0 <= i < j < arr.length, we consider the fraction arr[i] / arr[j].

Return the kth smallest fraction considered. Return your answer as an array of integers of size
2, where answer[0] == arr[i] and answer[1] == arr[j].

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 786
bun fullcheck 786
```
