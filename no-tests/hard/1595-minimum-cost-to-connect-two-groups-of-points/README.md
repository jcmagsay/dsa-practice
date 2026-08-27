# 1595. Minimum Cost to Connect Two Groups of Points

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-cost-to-connect-two-groups-of-points/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two groups of points where the first group has size1 points, the second group
has size2 points, and size1 >= size2.

The cost of the connection between any two points are given in an size1 x size2 matrix where
cost[i][j] is the cost of connecting point i of the first group and point j of the second group.
The groups are connected if each point in both groups is connected to one or more points in the
opposite group. In other words, each point in the first group must be connected to at least one
point in the second group, and each point in the second group must be connected to at least one
point in the first group.

Return the minimum cost it takes to connect the two groups.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1595
bun fullcheck 1595
```
