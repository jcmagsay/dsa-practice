# 2161. Partition Array According to Given Pivot

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/partition-array-according-to-given-pivot/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums and an integer pivot. Rearrange nums such that
the following conditions are satisfied:

- Every element less than pivot appears before every element greater than pivot.
- Every element equal to pivot appears in between the elements less than and greater than
  pivot.
- The relative order of the elements less than pivot and the elements greater than pivot
  is maintained.
  - More formally, consider every pi, pj where pi is the new position of the ith element
    and pj is the new position of the jth element. If i < j and both elements are smaller
    (or larger) than pivot, then pi < pj.

Return nums after the rearrangement.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2161
bun fullcheck 2161
```
