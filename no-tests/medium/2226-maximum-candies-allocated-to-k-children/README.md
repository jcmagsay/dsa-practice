# 2226. Maximum Candies Allocated to K Children

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-candies-allocated-to-k-children/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array candies. Each element in the array denotes a pile of
candies of size candies[i]. You can divide each pile into any number of sub piles, but you
cannot merge two piles together.

You are also given an integer k. You should allocate piles of candies to k children such that
each child gets the same number of candies. Each child can be allocated candies from only one
pile of candies and some piles of candies may go unused.

Return the maximum number of candies each child can get.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2226
bun fullcheck 2226
```
