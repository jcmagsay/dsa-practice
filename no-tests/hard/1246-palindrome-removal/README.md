# 1246. Palindrome Removal

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/palindrome-removal/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array arr.

In one move, you can select a palindromic subarray arr[i], arr[i + 1], ..., arr[j]
where i <= j, and remove that subarray from the given array. Note that after removing
a subarray, the elements on the left and on the right of that subarray move to fill
the gap left by the removal.

Return the minimum number of moves needed to remove all numbers from the array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1246
bun fullcheck 1246
```
