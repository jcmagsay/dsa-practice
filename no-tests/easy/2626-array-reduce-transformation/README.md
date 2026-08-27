# 2626. Array Reduce Transformation

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/array-reduce-transformation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer array nums, a reducer function fn, and an initial value init, return the final
result obtained by executing the fn function on each element of the array, sequentially,
passing in the return value from the calculation on the preceding element.

This result is achieved through the following operations: val = fn(init, nums[0]),
val = fn(val, nums[1]), val = fn(val, nums[2]), ... until every element in the array has been
processed. The ultimate value of val is then returned.

If the length of the array is 0, the function should return init.

Please solve it without using the built-in Array.reduce method.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2626
bun fullcheck 2626
```
