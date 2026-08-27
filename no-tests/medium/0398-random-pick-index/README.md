# 398. Random Pick Index

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/random-pick-index/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer array nums with possible duplicates, randomly output the index of a given
target number. You can assume that the given target number must exist in the array.

Implement the Solution class:

- Solution(int[] nums) Initializes the object with the array nums.
- int pick(int target) Picks a random index i from nums where nums[i] == target. If there
  are multiple valid i's, then each index should have an equal probability of returning.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 398
bun fullcheck 398
```
