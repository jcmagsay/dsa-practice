# 2634. Filter Elements from Array

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/filter-elements-from-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer array arr and a filtering function fn, return a filtered array filteredArr.

The fn function takes one or two arguments:
arr[i] - number from the arr
i - index of arr[i]

filteredArr should only contain the elements from the arr for which the expression
fn(arr[i], i) evaluates to a truthy value. A truthy value is a value where
Boolean(value) returns true.

Please solve it without the built-in Array.filter method.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2634
bun fullcheck 2634
```
