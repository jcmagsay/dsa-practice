# 3362. Zero Array Transformation III

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/zero-array-transformation-iii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array nums of length n and a 2D array queries where
queries[i] = [li, ri].

Each queries[i] represents the following action on nums:

- Decrement the value at each index in the range [li, ri] in nums by at most 1.
- The amount by which the value is decremented can be chosen independently for each index.

A Zero Array is an array with all its elements equal to 0.

Return the maximum number of elements that can be removed from queries, such that nums can
still be converted to a zero array using the remaining queries. If it is not possible to
convert nums to a zero array, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3362
bun fullcheck 3362
```
