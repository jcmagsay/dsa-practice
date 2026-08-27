# 2640. Find the Score of All Prefixes of an Array

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-the-score-of-all-prefixes-of-an-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

We define the conversion array conver of an array arr as follows:

- conver[i] = arr[i] + max(arr[0..i]) where max(arr[0..i]) is the maximum value of
  arr[j] over 0 <= j <= i.

We also define the score of an array arr as the sum of the values of the conversion array of arr.

Given a 0-indexed integer array nums of length n, return an array ans of length n where ans[i]
is the score of the prefix nums[0..i].

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2640
bun fullcheck 2640
```
