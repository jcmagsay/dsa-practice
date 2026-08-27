# 1594. Maximum Non Negative Product in a Matrix

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-non-negative-product-in-a-matrix/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a m x n matrix grid. Initially, you are located at the top-left corner (0, 0),
and in each step, you can only move right or down in the matrix.

Among all possible paths starting from the top-left corner (0, 0) and ending in the bottom-right
corner (m - 1, n - 1), find the path with the maximum non-negative product. The product of a
path is the product of all integers in the grid cells visited along the path.

Return the maximum non-negative product modulo 109 + 7. If the maximum product is negative,
return -1.

Notice that the modulo is performed after getting the maximum product.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1594
bun fullcheck 1594
```
