# 2966. Divide Array Into Arrays With Max Difference

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/divide-array-into-arrays-with-max-difference/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums of size n where n is a multiple of 3 and a positive
integer k.

Divide the array nums into n / 3 arrays of size 3 satisfying the following condition:

- The difference between any two elements in one array is less than or equal to k.

Return a 2D array containing the arrays. If it is impossible to satisfy the conditions, return
an empty array. And if there are multiple answers, return any of them.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2966
bun fullcheck 2966
```
