# 296. Best Meeting Point

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/best-meeting-point/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an m x n binary grid grid where each 1 marks the home of one friend, return the minimal
total travel distance.

The total travel distance is the sum of the distances between the houses of the friends and
the meeting point.

The distance is calculated using Manhattan Distance, where
distance(p1, p2) = |p2.x - p1.x| + |p2.y - p1.y|.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 296
bun fullcheck 296
```
