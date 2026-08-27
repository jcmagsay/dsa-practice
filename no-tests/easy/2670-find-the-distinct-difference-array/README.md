# 2670. Find the Distinct Difference Array

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/find-the-distinct-difference-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed array nums of length n.

The distinct difference array of nums is an array diff of length n such that diff[i] is
equal to the number of distinct elements in the suffix nums[i + 1, ..., n - 1] subtracted
from the number of distinct elements in the prefix nums[0, ..., i].

Return the distinct difference array of nums.

Note that nums[i, ..., j] denotes the subarray of nums starting at index i and ending at
index j inclusive. Particularly, if i > j then nums[i, ..., j] denotes an empty subarray.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2670
bun fullcheck 2670
```
