# 207. Course Schedule

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/course-schedule/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1.
You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you
must take course bi first if you want to take course ai.

For example, the pair [0, 1], indicates that to take course 0 you have to first take course 1.

Return true if you can finish all courses. Otherwise, return false.

## Input constraints

- `1 <= numCourses <= 2000`
- `0 <= prerequisites.length <= 5000`
- Prerequisite pairs are unique.

## Examples and test coverage

### Lite · core behavior

- **acyclic**
  - Input: `[2,[[1,0]]]`
  - Expected: `true`
- **cycle**
  - Input: `[2,[[1,0],[0,1]]]`
  - Expected: `false`
- **dependency chain**
  - Input: `[4,[[1,0],[2,1],[3,2]]]`
  - Expected: `true`
- **three-course cycle**
  - Input: `[3,[[1,0],[2,1],[0,2]]]`
  - Expected: `false`
- **multiple acyclic components**
  - Input: `[5,[[1,0],[3,2],[4,2]]]`
  - Expected: `true`

### Hard · edge and outlier behavior

- **no prerequisites**
  - Input: `[3,[]]`
  - Expected: `true`
- **disconnected cycle**
  - Input: `[4,[[1,0],[2,3],[3,2]]]`
  - Expected: `false`
- **diamond dependency**
  - Input: `[4,[[1,0],[2,0],[3,1],[3,2]]]`
  - Expected: `true`
- **self dependency**
  - Input: `[1,[[0,0]]]`
  - Expected: `false`
- **single course**
  - Input: `[1,[]]`
  - Expected: `true`

### Performance · O(V + E)

- traverses a maximum course chain (V = 2,000, E = 1,999)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 207
bun hard 207
bun perf 207
bun full 207
```
