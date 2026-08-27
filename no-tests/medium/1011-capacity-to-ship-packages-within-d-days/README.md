# 1011. Capacity To Ship Packages Within D Days

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A conveyor belt has packages that must be shipped from one port to another within days days.

The ith package on the conveyor belt has a weight of weights[i]. Each day, we load the ship
with packages on the conveyor belt (in the order given by weights). We may not load more weight
than the maximum weight capacity of the ship.

Return the least weight capacity of the ship that will result in all the packages on the conveyor
belt being shipped within days days.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1011
bun fullcheck 1011
```
