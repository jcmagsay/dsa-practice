# 3141. Maximum Hamming Distances

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-hamming-distances/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array nums and an integer m, with each element nums[i] satisfying 0 <= nums[i] < 2m,
return an array answer. The answer array should be of the same length as nums, where each
element answer[i] represents the maximum Hamming distance between nums[i] and any other element
nums[j] in the array.

The Hamming distance between two binary integers is defined as the number of positions at which
the corresponding bits differ (add leading zeroes if needed).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3141
bun fullcheck 3141
```
