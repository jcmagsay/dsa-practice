# 3208. Alternating Groups II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/alternating-groups-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a circle of red and blue tiles. You are given an array of integers colors and
an integer k. The color of tile i is represented by colors[i]:

- colors[i] == 0 means that tile i is red.
  -colors[i] == 1 means that tile i is blue.

An alternating group is every k contiguous tiles in the circle with alternating colors
(each tile in the group except the first and last one has a different color from its
left and right tiles).

Return the number of alternating groups.

Note that since colors represents a circle, the first and the last tiles are considered
to be next to each other.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3208
bun fullcheck 3208
```
