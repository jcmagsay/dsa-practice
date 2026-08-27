# 1962. Remove Stones to Minimize the Total

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/remove-stones-to-minimize-the-total/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array piles, where piles[i] represents the number
of stones in the ith pile, and an integer k. You should apply the following operation
exactly k times:

- Choose any piles[i] and remove ceil(piles[i] / 2) stones from it.

Notice that you can apply the operation on the same pile more than once.

Return the minimum possible total number of stones remaining after applying the k operations.

ceil(x) is the smallest integer that is greater than or equal to x (i.e., rounds x up).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1962
bun fullcheck 1962
```
