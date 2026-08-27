# 2933. High-Access Employees

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/high-access-employees/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 2D 0-indexed array of strings, accessTimes, with size n. For each i where
0 <= i <= n - 1, accessTimes[i][0] represents the name of an employee, and accessTimes[i][1]
represents the access time of that employee. All entries in accessTimes are within the same day.

The access time is represented as four digits using a 24-hour time format, for example, "0800"
or "2250".

An employee is said to be high-access if he has accessed the system three or more times within
a one-hour period.

Times with exactly one hour of difference are not considered part of the same one-hour period.
For example, "0815" and "0915" are not part of the same one-hour period.

Access times at the start and end of the day are not counted within the same one-hour period.
For example, "0005" and "2350" are not part of the same one-hour period.

Return a list that contains the names of high-access employees with any order you want.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2933
bun fullcheck 2933
```
