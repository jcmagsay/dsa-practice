# 2297. Jump Game VIII

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/jump-game-viii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums of length n. You are initially standing at index 0.
You can jump from index i to index j where i < j if:

- nums[i] <= nums[j] and nums[k] < nums[i] for all indexes k in the range i < k < j, or
- nums[i] > nums[j] and nums[k] >= nums[i] for all indexes k in the range i < k < j.

You are also given an integer array costs of length n where costs[i] denotes the cost of jumping
to index i.

Return the minimum cost to jump to the index n - 1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2297
bun fullcheck 2297
```
