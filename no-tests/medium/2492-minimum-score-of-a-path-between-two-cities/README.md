# 2492. Minimum Score of a Path Between Two Cities

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-score-of-a-path-between-two-cities/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a positive integer n representing n cities numbered from 1 to n. You are also
given a 2D array roads where roads[i] = [ai, bi, distancei] indicates that there is a
bidirectional road between cities ai and bi with a distance equal to distancei. The cities
graph is not necessarily connected.

The score of a path between two cities is defined as the minimum distance of a road in this
path.

Return the minimum possible score of a path between cities 1 and n.

Note:

- A path is a sequence of roads between two cities.
- It is allowed for a path to contain the same road multiple times, and you can visit cities 1
  and n multiple times along the path.
- The test cases are generated such that there is at least one path between 1 and n.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2492
bun fullcheck 2492
```
