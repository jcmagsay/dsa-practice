# 1551. Minimum Operations to Make Array Equal

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-array-equal/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have an array arr of length n where arr[i] = (2 * i) + 1 for all valid values
of i (i.e., 0 <= i < n).

In one operation, you can select two indices x and y where 0 <= x, y < n and subtract
1 from arr[x] and add 1 to arr[y] (i.e., perform arr[x] -=1 and arr[y] += 1). The goal
is to make all the elements of the array equal. It is guaranteed that all the elements
of the array can be made equal using some operations.

Given an integer n, the length of the array, return the minimum number of operations
needed to make all the elements of arr equal.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1551
bun fullcheck 1551
```
