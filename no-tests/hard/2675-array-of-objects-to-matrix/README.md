# 2675. Array of Objects to Matrix

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/array-of-objects-to-matrix/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Write a function that converts an array of objects arr into a matrix m.

arr is an array of objects or arrays. Each item in the array can be deeply nested with child
arrays and child objects. It can also contain numbers, strings, booleans, and null values.

The first row m should be the column names. If there is no nesting, the column names are the
unique keys within the objects. If there is nesting, the column names are the respective paths
in the object separated by ".".

Each of the remaining rows corresponds to an object in arr. Each value in the matrix corresponds
to a value in an object. If a given object doesn't contain a value for a given column, the cell
should contain an empty string "".

The columns in the matrix should be in lexographically ascending order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2675
bun fullcheck 2675
```
