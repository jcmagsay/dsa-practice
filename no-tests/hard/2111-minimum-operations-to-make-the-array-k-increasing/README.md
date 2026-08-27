# 2111. Minimum Operations to Make the Array K-Increasing

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-the-array-k-increasing/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed array arr consisting of n positive integers, and a positive integer k.

The array arr is called K-increasing if arr[i-k] <= arr[i] holds for every index i, where
k <= i <= n-1.

- For example, arr = [4, 1, 5, 2, 6, 2] is K-increasing for k = 2 because:
  - arr[0] <= arr[2] (4 <= 5)
  - arr[1] <= arr[3] (1 <= 2)
  - arr[2] <= arr[4] (5 <= 6)
  - arr[3] <= arr[5] (2 <= 2)
- However, the same arr is not K-increasing for k = 1 (because arr[0] > arr[1]) or k = 3 (because
  arr[0] > arr[3]).

In one operation, you can choose an index i and change arr[i] into any positive integer.

Return the minimum number of operations required to make the array K-increasing for the given k.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2111
bun fullcheck 2111
```
