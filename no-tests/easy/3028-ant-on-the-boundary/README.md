# 3028. Ant on the Boundary

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/ant-on-the-boundary/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

An ant is on a boundary. It sometimes goes left and sometimes right.

You are given an array of non-zero integers nums. The ant starts reading nums from the
first element of it to its end. At each step, it moves according to the value of the
current element:

- If nums[i] < 0, it moves left by -nums[i] units.
- If nums[i] > 0, it moves right by nums[i] units.

Return the number of times the ant returns to the boundary.

Notes:

- There is an infinite space on both sides of the boundary.
- We check whether the ant is on the boundary only after it has moved |nums[i]| units.
  In other words, if the ant crosses the boundary during its movement, it does not count.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3028
bun fullcheck 3028
```
