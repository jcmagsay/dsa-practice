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

## Examples

### Obvious cases

**acyclic**

- Input arguments: `[2,[[1,0]]]`
- Expected: `true`

**Why this is correct:** Treat each pair `[course, prerequisite]` as a directed edge. A topological traversal of `[[1,0]]` can remove all `2` courses, so completion is `true`.

**cycle**

- Input arguments: `[2,[[1,0],[0,1]]]`
- Expected: `false`

**Why this is correct:** Treat each pair `[course, prerequisite]` as a directed edge. A topological traversal of `[[1,0],[0,1]]` stops before removing every course because a directed cycle remains, so completion is `false`.

**dependency chain**

- Input arguments: `[4,[[1,0],[2,1],[3,2]]]`
- Expected: `true`

**Why this is correct:** Treat each pair `[course, prerequisite]` as a directed edge. A topological traversal of `[[1,0],[2,1],[3,2]]` can remove all `4` courses, so completion is `true`.

**three-course cycle**

- Input arguments: `[3,[[1,0],[2,1],[0,2]]]`
- Expected: `false`

**Why this is correct:** Treat each pair `[course, prerequisite]` as a directed edge. A topological traversal of `[[1,0],[2,1],[0,2]]` stops before removing every course because a directed cycle remains, so completion is `false`.

**multiple acyclic components**

- Input arguments: `[5,[[1,0],[3,2],[4,2]]]`
- Expected: `true`

**Why this is correct:** Treat each pair `[course, prerequisite]` as a directed edge. A topological traversal of `[[1,0],[3,2],[4,2]]` can remove all `5` courses, so completion is `true`.

### Edge and outlier cases

**no prerequisites**

- Input arguments: `[3,[]]`
- Expected: `true`

**Why this is correct:** Treat each pair `[course, prerequisite]` as a directed edge. A topological traversal of `[]` can remove all `3` courses, so completion is `true`.

**disconnected cycle**

- Input arguments: `[4,[[1,0],[2,3],[3,2]]]`
- Expected: `false`

**Why this is correct:** Treat each pair `[course, prerequisite]` as a directed edge. A topological traversal of `[[1,0],[2,3],[3,2]]` stops before removing every course because a directed cycle remains, so completion is `false`.

**diamond dependency**

- Input arguments: `[4,[[1,0],[2,0],[3,1],[3,2]]]`
- Expected: `true`

**Why this is correct:** Treat each pair `[course, prerequisite]` as a directed edge. A topological traversal of `[[1,0],[2,0],[3,1],[3,2]]` can remove all `4` courses, so completion is `true`.

**self dependency**

- Input arguments: `[1,[[0,0]]]`
- Expected: `false`

**Why this is correct:** Treat each pair `[course, prerequisite]` as a directed edge. A topological traversal of `[[0,0]]` stops before removing every course because a directed cycle remains, so completion is `false`.

**single course**

- Input arguments: `[1,[]]`
- Expected: `true`

**Why this is correct:** Treat each pair `[course, prerequisite]` as a directed edge. A topological traversal of `[]` can remove all `1` courses, so completion is `true`.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 207
bun hard 207
bun perf 207
bun full 207
```
