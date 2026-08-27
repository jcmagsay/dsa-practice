# 1073. Adding Two Negabinary Numbers

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/adding-two-negabinary-numbers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given two numbers arr1 and arr2 in base -2, return the result of adding them together.

Each number is given in array format: as an array of 0s and 1s, from most significant
bit to least significant bit. For example, arr = [1,1,0,1] represents the number
(-2)^3 + (-2)^2 + (-2)^0 = -3. A number arr in array, format is also guaranteed to
have no leading zeros: either arr == [0] or arr[0] == 1.

Return the result of adding arr1 and arr2 in the same format: as an array of 0s and 1s
with no leading zeros.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1073
bun fullcheck 1073
```
