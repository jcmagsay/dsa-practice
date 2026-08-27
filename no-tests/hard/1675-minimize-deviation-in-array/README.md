# 1675. Minimize Deviation in Array

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimize-deviation-in-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array nums of n positive integers.

You can perform two types of operations on any element of the array any number of times:

- If the element is even, divide it by 2.
  - For example, if the array is [1,2,3,4], then you can do this operation on the last element,
    and the array will be [1,2,3,2].
- If the element is odd, multiply it by 2.
  - For example, if the array is [1,2,3,4], then you can do this operation on the first element,
    and the array will be [2,2,3,4].

The deviation of the array is the maximum difference between any two elements in the array.

Return the minimum deviation the array can have after performing some number of operations.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1675
bun fullcheck 1675
```
