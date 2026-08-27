# 1580. Put Boxes Into the Warehouse II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/put-boxes-into-the-warehouse-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two arrays of positive integers, boxes and warehouse, representing the heights
of some boxes of unit width and the heights of n rooms in a warehouse respectively. The
warehouse's rooms are labeled from 0 to n - 1 from left to right where warehouse[i] (0-indexed)
is the height of the ith room.

Boxes are put into the warehouse by the following rules:

- Boxes cannot be stacked.
- You can rearrange the insertion order of the boxes.
- Boxes can be pushed into the warehouse from either side (left or right)
- If the height of some room in the warehouse is less than the height of a box, then that box
  and all other boxes behind it will be stopped before that room.

Return the maximum number of boxes you can put into the warehouse.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1580
bun fullcheck 1580
```
