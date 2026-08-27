# 565. Array Nesting

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/array-nesting/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A zero-indexed array A of length N contains all integers from 0 to N-1.
Find and return the longest length of set S, where S[i] = {A[i],
A[A[i]], A[A[A[i]]], ... } subjected to the rule below.

Suppose the first element in S starts with the selection of element
A[i] of index = i, the next element in S should be A[A[i]], and then
A[A[A[i]]]… By that analogy, we stop adding right before a duplicate
element occurs in S.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 565
bun fullcheck 565
```
