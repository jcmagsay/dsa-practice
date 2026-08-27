# 2823. Deep Object Filter

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/deep-object-filter/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an object or an array obj and a function fn, return a filtered object or array
filteredObject.

Function deepFilter should perform a deep filter operation on the obj. The deep filter
operation should remove properties for which the output of the filter function fn is
false, as well as any empty objects or arrays that remain after the keys have been removed.

If the deep filter operation results in an empty object or array, with no remaining
properties, deepFilter should return undefined to indicate that there is no valid data
left in the filteredObject.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2823
bun fullcheck 2823
```
