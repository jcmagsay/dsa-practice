# 1252. Cells with Odd Values in a Matrix

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/cells-with-odd-values-in-a-matrix/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given `n` and `m` which are the dimensions of a matrix
initialized by zeros and given an array `indices`
where `indices[i] = [ri, ci]`.
For each pair of `[ri, ci]` you have to increment all
cells in row `ri` and column `ci` by 1.

Return the number of cells with odd values in the
matrix after applying the increment to all `indices`.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1252
bun fullcheck 1252
```
