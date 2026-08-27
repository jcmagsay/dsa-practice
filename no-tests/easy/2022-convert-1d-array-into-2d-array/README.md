# 2022. Convert 1D Array Into 2D Array

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/convert-1d-array-into-2d-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed 1-dimensional (1D) integer array original, and two integers,
m and n. You are tasked with creating a 2-dimensional (2D) array with m rows and n
columns using all the elements from original.

The elements from indices 0 to n - 1 (inclusive) of original should form the first row
of the constructed 2D array, the elements from indices n to 2 * n - 1 (inclusive) should
form the second row of the constructed 2D array, and so on.

Return an m x n 2D array constructed according to the above procedure, or an empty 2D array
if it is impossible.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2022
bun fullcheck 2022
```
