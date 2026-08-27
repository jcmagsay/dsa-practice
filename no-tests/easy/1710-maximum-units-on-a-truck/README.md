# 1710. Maximum Units on a Truck

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/maximum-units-on-a-truck/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are assigned to put some amount of boxes onto one truck. You are given a 2D array
boxTypes, where boxTypes[i] = [numberOfBoxesi, numberOfUnitsPerBoxi]:

- numberOfBoxesi is the number of boxes of type i.
- numberOfUnitsPerBoxi is the number of units in each box of the type i.

You are also given an integer truckSize, which is the maximum number of boxes that can be
put on the truck. You can choose any boxes to put on the truck as long as the number of
boxes does not exceed truckSize.

Return the maximum total number of units that can be put on the truck.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1710
bun fullcheck 1710
```
