# 757. Set Intersection Size At Least Two

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/set-intersection-size-at-least-two/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 2D integer array intervals where intervals[i] = [starti, endi] represents
all the integers from starti to endi inclusively.

A containing set is an array nums where each interval from intervals has at least two
integers in nums.

For example, if intervals = [[1,3], [3,7], [8,9]], then [1,2,4,7,8,9] and [2,3,4,8,9]
are containing sets.

Return the minimum possible size of a containing set.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 757
bun fullcheck 757
```
