# 2568. Minimum Impossible OR

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-impossible-or/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums.

We say that an integer x is expressible from nums if there exist some integers
0 <= index1 < index2 < ... < indexk < nums.length for which
nums[index1] | nums[index2] | ... | nums[indexk] = x. In other words, an
integer is expressible if it can be written as the bitwise OR of some subsequence
of nums.

Return the minimum positive non-zero integer that is not expressible from nums.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2568
bun fullcheck 2568
```
