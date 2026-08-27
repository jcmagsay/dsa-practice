# 1914. Cyclically Rotating a Grid

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/cyclically-rotating-a-grid/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an m x n integer matrix grid, where m and n are both even integers, and
an integer k.

The matrix is composed of several layers, which is shown in the below image, where each
color is its own layer.

A cyclic rotation of the matrix is done by cyclically rotating each layer in the matrix.
To cyclically rotate a layer once, each element in the layer will take the place of the
adjacent element in the counter-clockwise direction. An example rotation is shown below.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1914
bun fullcheck 1914
```
