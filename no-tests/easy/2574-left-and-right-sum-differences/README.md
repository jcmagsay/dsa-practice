# 2574. Left and Right Sum Differences

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/left-and-right-sum-differences/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums of size n.

Define two arrays leftSum and rightSum where:

- leftSum[i] is the sum of elements to the left of the index i in the array nums.
  If there is no such element, leftSum[i] = 0.
- rightSum[i] is the sum of elements to the right of the index i in the array nums.
  If there is no such element, rightSum[i] = 0.

Return an integer array answer of size n where answer[i] = |leftSum[i] - rightSum[i]|.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2574
bun fullcheck 2574
```
