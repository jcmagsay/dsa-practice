# 932. Beautiful Array

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/beautiful-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

An array nums of length n is beautiful if:

- nums is a permutation of the integers in the range [1, n].
- For every 0 <= i < j < n, there is no index k with i < k < j where
  2 * nums[k] == nums[i] + nums[j].

Given the integer n, return any beautiful array nums of length n.
There will be at least one valid answer for the given n.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 932
bun fullcheck 932
```
