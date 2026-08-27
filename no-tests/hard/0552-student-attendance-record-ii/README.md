# 552. Student Attendance Record II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/student-attendance-record-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

An attendance record for a student can be represented as a string where each character
signifies whether the student was absent, late, or present on that day. The record only
contains the following three characters:

- 'A': Absent.
- 'L': Late.
- 'P': Present.

Any student is eligible for an attendance award if they meet both of the following
criteria:

- The student was absent ('A') for strictly fewer than 2 days total.
- The student was never late ('L') for 3 or more consecutive days.

Given an integer n, return the number of possible attendance records of length n that make
a student eligible for an attendance award. The answer may be very large, so return it
modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 552
bun fullcheck 552
```
