# 1389. Create Target Array in the Given Order

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/create-target-array-in-the-given-order/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given two arrays of integers nums and index. Your task is to create target array
under the following rules:

- Initially target array is empty.
- From left to right read nums[i] and index[i], insert at index index[i] the value
  nums[i] in target array.
- Repeat the previous step until there are no elements to read in nums and index.
- Return the target array.

It is guaranteed that the insertion operations will be valid.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1389
bun fullcheck 1389
```
