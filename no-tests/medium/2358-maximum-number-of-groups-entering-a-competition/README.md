# 2358. Maximum Number of Groups Entering a Competition

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-number-of-groups-entering-a-competition/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a positive integer array grades which represents the grades of students in
a university. You would like to enter all these students into a competition in ordered
non-empty groups, such that the ordering meets the following conditions:

- The sum of the grades of students in the ith group is less than the sum of the grades of
  students in the (i + 1)th group, for all groups (except the last).
- The total number of students in the ith group is less than the total number of students
  in the (i + 1)th group, for all groups (except the last).

Return the maximum number of groups that can be formed.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2358
bun fullcheck 2358
```
