# 1403. Minimum Subsequence in Non-Increasing Order

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/minimum-subsequence-in-non-increasing-order/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the array nums, obtain a subsequence of the array whose sum of elements is strictly
greater than the sum of the non included elements in such subsequence.

If there are multiple solutions, return the subsequence with minimum size and if there still
exist multiple solutions, return the subsequence with the maximum total sum of all its elements.
A subsequence of an array can be obtained by erasing some (possibly zero) elements from the
array.

Note that the solution with the given constraints is guaranteed to be unique. Also return the
answer sorted in non-increasing order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1403
bun fullcheck 1403
```
