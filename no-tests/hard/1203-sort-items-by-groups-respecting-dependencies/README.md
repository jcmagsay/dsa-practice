# 1203. Sort Items by Groups Respecting Dependencies

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n items each belonging to zero or one of m groups where group[i] is the group that
the i-th item belongs to and it's equal to -1 if the i-th item belongs to no group. The items
and the groups are zero indexed. A group can have no item belonging to it.

Return a sorted list of the items such that:

- The items that belong to the same group are next to each other in the sorted list.
- There are some relations between these items where beforeItems[i] is a list containing all
  the items that should come before the i-th item in the sorted array (to the left of the i-th
  item).

Return any solution if there is more than one solution and return an empty list if there is
no solution.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1203
bun fullcheck 1203
```
