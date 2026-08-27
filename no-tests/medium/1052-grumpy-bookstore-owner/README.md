# 1052. Grumpy Bookstore Owner

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/grumpy-bookstore-owner/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a bookstore owner that has a store open for n minutes. You are given an integer array
customers of length n where customers[i] is the number of the customers that enter the store
at the start of the ith minute and all those customers leave after the end of that minute.

During certain minutes, the bookstore owner is grumpy. You are given a binary array grumpy
where grumpy[i] is 1 if the bookstore owner is grumpy during the ith minute, and is 0 otherwise.

When the bookstore owner is grumpy, the customers entering during that minute are not satisfied.
Otherwise, they are satisfied.

The bookstore owner knows a secret technique to remain not grumpy for minutes consecutive
minutes, but this technique can only be used once.

Return the maximum number of customers that can be satisfied throughout the day.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1052
bun fullcheck 1052
```
