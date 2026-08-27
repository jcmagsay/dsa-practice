# 2122. Recover the Original Array

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/recover-the-original-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Alice had a 0-indexed array arr consisting of n positive integers. She chose an arbitrary
positive integer k and created two new 0-indexed integer arrays lower and higher in the
following manner:

1. lower[i] = arr[i] - k, for every index i where 0 <= i < n
2. higher[i] = arr[i] + k, for every index i where 0 <= i < n

Unfortunately, Alice lost all three arrays. However, she remembers the integers that were
present in the arrays lower and higher, but not the array each integer belonged to. Help
Alice and recover the original array.

Given an array nums consisting of 2n integers, where exactly n of the integers were present
in lower and the remaining in higher, return the original array arr. In case the answer is
not unique, return any valid array.

Note: The test cases are generated such that there exists at least one valid array arr.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2122
bun fullcheck 2122
```
