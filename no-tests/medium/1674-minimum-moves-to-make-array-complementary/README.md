# 1674. Minimum Moves to Make Array Complementary

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-moves-to-make-array-complementary/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums of even length n and an integer limit. In one move, you
can replace any integer from nums with another integer between 1 and limit, inclusive.

The array nums is complementary if for all indices i (0-indexed), nums[i] + nums[n - 1 - i]
equals the same number. For example, the array [1,2,3,4] is complementary because for all
indices i, nums[i] + nums[n - 1 - i] = 5.

Return the minimum number of moves required to make nums complementary.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1674
bun fullcheck 1674
```
