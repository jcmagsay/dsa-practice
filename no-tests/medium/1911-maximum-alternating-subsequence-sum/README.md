# 1911. Maximum Alternating Subsequence Sum

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-alternating-subsequence-sum/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

The alternating sum of a 0-indexed array is defined as the sum of the elements at even
indices minus the sum of the elements at odd indices.

- For example, the alternating sum of [4,2,5,3] is (4 + 5) - (2 + 3) = 4.

Given an array nums, return the maximum alternating sum of any subsequence of nums (after
reindexing the elements of the subsequence).

A subsequence of an array is a new array generated from the original array by deleting some
elements (possibly none) without changing the remaining elements' relative order. For
example, [2,7,4] is a subsequence of [4,2,3,7,2,1,4] (the underlined elements),
while [2,4,2] is not.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1911
bun fullcheck 1911
```
