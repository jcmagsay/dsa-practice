# 2698. Find the Punishment Number of an Integer

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-the-punishment-number-of-an-integer/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a positive integer n, return the punishment number of n.

The punishment number of n is defined as the sum of the squares of all integers i such that:

- 1 <= i <= n
- The decimal representation of i * i can be partitioned into contiguous substrings such that
  the sum of the integer values of these substrings equals i.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2698
bun fullcheck 2698
```
