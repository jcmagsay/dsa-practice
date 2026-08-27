# 1738. Find Kth Largest XOR Coordinate Value

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-kth-largest-xor-coordinate-value/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 2D matrix of size m x n, consisting of non-negative integers. You are also
given an integer k.

The value of coordinate (a, b) of the matrix is the XOR of all matrix[i][j] where
0 <= i <= a < m and 0 <= j <= b < n (0-indexed).

Find the kth largest value (1-indexed) of all the coordinates of matrix.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1738
bun fullcheck 1738
```
