# 3069. Distribute Elements Into Two Arrays I

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/distribute-elements-into-two-arrays-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 1-indexed array of distinct integers nums of length n.

You need to distribute all the elements of nums between two arrays arr1 and arr2 using n
operations. In the first operation, append nums[1] to arr1. In the second operation,
append nums[2] to arr2. Afterwards, in the ith operation:

- If the last element of arr1 is greater than the last element of arr2, append nums[i] to arr1.
  Otherwise, append nums[i] to arr2.

The array result is formed by concatenating the arrays arr1 and arr2. For example, if
arr1 == [1,2,3] and arr2 == [4,5,6], then result = [1,2,3,4,5,6].

Return the array result.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3069
bun fullcheck 3069
```
