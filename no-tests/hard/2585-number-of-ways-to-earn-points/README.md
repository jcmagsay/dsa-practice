# 2585. Number of Ways to Earn Points

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/number-of-ways-to-earn-points/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a test that has n types of questions. You are given an integer target and a 0-indexed
2D integer array types where types[i] = [counti, marksi] indicates that there are counti
questions of the ith type, and each one of them is worth marksi points.

Return the number of ways you can earn exactly target points in the exam. Since the answer may
be too large, return it modulo 109 + 7.

Note that questions of the same type are indistinguishable.

- For example, if there are 3 questions of the same type, then solving the 1st and 2nd questions
  is the same as solving the 1st and 3rd questions, or the 2nd and 3rd questions.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2585
bun fullcheck 2585
```
