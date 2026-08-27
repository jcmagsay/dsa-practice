# 1654. Minimum Jumps to Reach Home

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-jumps-to-reach-home/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A certain bug's home is on the x-axis at position x. Help them get there from position 0.

The bug jumps according to the following rules:

- It can jump exactly a positions forward (to the right).
- It can jump exactly b positions backward (to the left).
- It cannot jump backward twice in a row.
- It cannot jump to any forbidden positions.

The bug may jump forward beyond its home, but it cannot jump to positions numbered with
negative integers.

Given an array of integers forbidden, where forbidden[i] means that the bug cannot jump to
the position forbidden[i], and integers a, b, and x, return the minimum number of jumps
needed for the bug to reach its home. If there is no possible sequence of jumps that lands
the bug on position x, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1654
bun fullcheck 1654
```
