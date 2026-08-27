# 3347. Maximum Frequency of an Element After Performing Operations II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums and two integers k and numOperations.

You must perform an operation numOperations times on nums, where in each operation you:

- Select an index i that was not selected in any previous operations.
- Add an integer in the range [-k, k] to nums[i].

Return the maximum possible frequency of any element in nums after performing the operations.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3347
bun fullcheck 3347
```
