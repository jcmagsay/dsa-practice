# 256. Paint House

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/paint-house/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a row of n houses, where each house can be painted one of three colors: red, blue,
or green. The cost of painting each house with a certain color is different. You have to
paint all the houses such that no two adjacent houses have the same color.

The cost of painting each house with a certain color is represented by an n x 3 cost matrix
costs.

- For example, costs[0][0] is the cost of painting house 0 with the color red; costs[1][2]
  is the cost of painting house 1 with color green, and so on...

Return the minimum cost to paint all houses.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 256
bun fullcheck 256
```
