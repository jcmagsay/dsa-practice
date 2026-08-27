# 931. Minimum Falling Path Sum

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-falling-path-sum/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an n x n array of integers matrix, return the minimum sum of any falling path
through matrix.

A falling path starts at any element in the first row and chooses the element in the
next row that is either directly below or diagonally left/right. Specifically, the
next element from position (row, col) will be (row + 1, col - 1), (row + 1, col),
or (row + 1, col + 1).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 931
bun fullcheck 931
```
