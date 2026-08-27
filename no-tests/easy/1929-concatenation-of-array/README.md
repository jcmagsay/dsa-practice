# 1929. Concatenation of Array

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/concatenation-of-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer array `nums` of length `n`, you want to create an
array `ans` of length `2n` where `ans[i] == nums[i`] and
`ans[i + n] == nums[i]` for `0 <= i < n` (0-indexed).

Specifically, `ans` is the concatenation of two `nums` arrays.

Return the array `ans`.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1929
bun fullcheck 1929
```
