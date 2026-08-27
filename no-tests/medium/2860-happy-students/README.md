# 2860. Happy Students

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/happy-students/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums of length n where n is the total number of
students in the class. The class teacher tries to select a group of students so that
all the students remain happy.

The ith student will become happy if one of these two conditions is met:

- The student is selected and the total number of selected students is strictly greater
  than nums[i].
- The student is not selected and the total number of selected students is strictly less
  than nums[i].

Return the number of ways to select a group of students so that everyone remains happy.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2860
bun fullcheck 2860
```
