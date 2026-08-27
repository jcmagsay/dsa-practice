# 1257. Smallest Common Region

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/smallest-common-region/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given some lists of regions where the first region of each list directly contains
all other regions in that list.

If a region x contains a region y directly, and region y contains region z directly, then
region x is said to contain region z indirectly. Note that region x also indirectly contains
all regions indirectly containd in y.

Naturally, if a region x contains (either directly or indirectly) another region y, then x
is bigger than or equal to y in size. Also, by definition, a region x contains itself.

Given two regions: region1 and region2, return the smallest region that contains both of them.

It is guaranteed the smallest region exists.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1257
bun fullcheck 1257
```
