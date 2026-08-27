# 3443. Maximum Manhattan Distance After K Changes

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-manhattan-distance-after-k-changes/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s consisting of the characters 'N', 'S', 'E', and 'W', where s[i]
indicates movements in an infinite grid:

- 'N' : Move north by 1 unit.
- 'S' : Move south by 1 unit.
- 'E' : Move east by 1 unit.
- 'W' : Move west by 1 unit.

Initially, you are at the origin (0, 0). You can change at most k characters to any of the
four directions.

Find the maximum Manhattan distance from the origin that can be achieved at any time while
performing the movements in order.

The Manhattan Distance between two cells (xi, yi) and (xj, yj) is |xi - xj| + |yi - yj|.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3443
bun fullcheck 3443
```
