# 1632. Rank Transform of a Matrix

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/rank-transform-of-a-matrix/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an m x n matrix, return a new matrix answer where answer[row][col] is the rank of
matrix[row][col].

The rank is an integer that represents how large an element is compared to other elements.
It is calculated using the following rules:

- The rank is an integer starting from 1.
- If two elements p and q are in the same row or column, then:
  - If p < q then rank(p) < rank(q)
  - If p == q then rank(p) == rank(q)
  - If p > q then rank(p) > rank(q)
- The rank should be as small as possible.

The test cases are generated so that answer is unique under the given rules.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1632
bun fullcheck 1632
```
