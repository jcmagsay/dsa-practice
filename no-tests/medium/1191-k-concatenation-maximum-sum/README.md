# 1191. K-Concatenation Maximum Sum

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/k-concatenation-maximum-sum/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer array arr and an integer k, modify the array by repeating it k times.

For example, if arr = [1, 2] and k = 3 then the modified array will be [1, 2, 1, 2, 1, 2].

Return the maximum sub-array sum in the modified array. Note that the length of the sub-array
can be 0 and its sum in that case is 0.

As the answer can be very large, return the answer modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1191
bun fullcheck 1191
```
