# 3075. Maximize Happiness of Selected Children

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximize-happiness-of-selected-children/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array happiness of length n, and a positive integer k.

There are n children standing in a queue, where the ith child has happiness value
happiness[i]. You want to select k children from these n children in k turns.

In each turn, when you select a child, the happiness value of all the children that
have not been selected till now decreases by 1. Note that the happiness value cannot
become negative and gets decremented only if it is positive.

Return the maximum sum of the happiness values of the selected children you can
achieve by selecting k children.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3075
bun fullcheck 3075
```
