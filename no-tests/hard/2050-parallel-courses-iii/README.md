# 2050. Parallel Courses III

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/parallel-courses-iii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer n, which indicates that there are n courses labeled from 1 to n.
You are also given a 2D integer array relations where relations[j] = [prevCoursej, nextCoursej]
denotes that course prevCoursej has to be completed before course nextCoursej (prerequisite
relationship). Furthermore, you are given a 0-indexed integer array time where time[i] denotes
how many months it takes to complete the (i+1)th course.

You must find the minimum number of months needed to complete all the courses following these
rules:

- You may start taking a course at any time if the prerequisites are met.
- Any number of courses can be taken at the same time.

Return the minimum number of months needed to complete all the courses.

Note: The test cases are generated such that it is possible to complete every course (i.e., the
graph is a directed acyclic graph).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2050
bun fullcheck 2050
```
