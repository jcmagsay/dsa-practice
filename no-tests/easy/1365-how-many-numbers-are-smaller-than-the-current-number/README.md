# 1365. How Many Numbers Are Smaller Than the Current Number

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the array nums, for each nums[i] find out how many numbers in the array are smaller
than it. That is, for each nums[i] you have to count the number of valid j's such that
j != i and nums[j] < nums[i].

Return the answer in an array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1365
bun fullcheck 1365
```
