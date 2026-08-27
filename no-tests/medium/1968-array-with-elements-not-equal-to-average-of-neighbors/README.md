# 1968. Array With Elements Not Equal to Average of Neighbors

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/array-with-elements-not-equal-to-average-of-neighbors/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed array nums of distinct integers. You want to rearrange the elements
in the array such that every element in the rearranged array is not equal to the average of
its neighbors.

More formally, the rearranged array should have the property such that for every i in the
range 1 <= i < nums.length - 1, (nums[i-1] + nums[i+1]) / 2 is not equal to nums[i].

Return any rearrangement of nums that meets the requirements.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1968
bun fullcheck 1968
```
