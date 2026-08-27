# 978. Longest Turbulent Subarray

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/longest-turbulent-subarray/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer array arr, return the length of a maximum size turbulent subarray of arr.

A subarray is turbulent if the comparison sign flips between each adjacent pair of elements
in the subarray.

More formally, a subarray [arr[i], arr[i + 1], ..., arr[j]] of arr is said to be turbulent
if and only if:

- For i <= k < j:
  - arr[k] > arr[k + 1] when k is odd, and
  - arr[k] < arr[k + 1] when k is even.
- Or, for i <= k < j:
  - arr[k] > arr[k + 1] when k is even, and
  - arr[k] < arr[k + 1] when k is odd.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 978
bun fullcheck 978
```
