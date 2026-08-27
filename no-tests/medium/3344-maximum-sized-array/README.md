# 3344. Maximum Sized Array

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-sized-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a positive integer s, let A be a 3D array of dimensions n × n × n, where each
element A[i][j][k] is defined as:

- A[i][j][k] = i * (j OR k), where 0 <= i, j, k < n.

Return the maximum possible value of n such that the sum of all elements in array A
does not exceed s.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3344
bun fullcheck 3344
```
