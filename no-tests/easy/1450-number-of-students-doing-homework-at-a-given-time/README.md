# 1450. Number of Students Doing Homework at a Given Time

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/number-of-students-doing-homework-at-a-given-time/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given two integer arrays startTime and endTime and given an integer queryTime.

The ith student started doing their homework at the time startTime[i] and finished it
at time endTime[i].

Return the number of students doing their homework at time queryTime. More formally,
return the number of students where queryTime lays in the interval [startTime[i],
endTime[i]] inclusive.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1450
bun fullcheck 1450
```
