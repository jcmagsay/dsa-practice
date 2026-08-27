# 2616. Minimize the Maximum Difference of Pairs

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimize-the-maximum-difference-of-pairs/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums and an integer p. Find p pairs of indices
of nums such that the maximum difference amongst all the pairs is minimized. Also, ensure
no index appears more than once amongst the p pairs.

Note that for a pair of elements at the index i and j, the difference of this pair is
|nums[i] - nums[j]|, where |x| represents the absolute value of x.

Return the minimum maximum difference among all p pairs. We define the maximum of an empty
set to be zero.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2616
bun fullcheck 2616
```
