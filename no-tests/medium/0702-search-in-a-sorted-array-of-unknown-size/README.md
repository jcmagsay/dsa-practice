# 702. Search in a Sorted Array of Unknown Size

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/search-in-a-sorted-array-of-unknown-size/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

This is an interactive problem.

You have a sorted array of unique elements and an unknown size. You do not have an access
to the array but you can use the ArrayReader interface to access it. You can call
ArrayReader.get(i) that:

- returns the value at the ith index (0-indexed) of the secret array (i.e., secret[i]), or
- returns 231 - 1 if the i is out of the boundary of the array.

You are also given an integer target.

Return the index k of the hidden array where secret[k] == target or return -1 otherwise.

You must write an algorithm with O(log n) runtime complexity.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 702
bun fullcheck 702
```
