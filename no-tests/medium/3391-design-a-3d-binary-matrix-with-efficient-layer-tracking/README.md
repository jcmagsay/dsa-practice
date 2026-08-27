# 3391. Design a 3D Binary Matrix with Efficient Layer Tracking

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/design-a-3d-binary-matrix-with-efficient-layer-tracking/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a n x n x n binary 3D array matrix.

Implement the Matrix3D class:

- Matrix3D(int n) Initializes the object with the 3D binary array matrix, where all elements
  are initially set to 0.
- void setCell(int x, int y, int z) Sets the value at matrix[x][y][z] to 1.
- void unsetCell(int x, int y, int z) Sets the value at matrix[x][y][z] to 0.
- int largestMatrix() Returns the index x where matrix[x] contains the most number of 1's.
  If there are multiple such indices, return the largest x.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3391
bun fullcheck 3391
```
