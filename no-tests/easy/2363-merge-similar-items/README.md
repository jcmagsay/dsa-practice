# 2363. Merge Similar Items

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/merge-similar-items/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two 2D integer arrays, items1 and items2, representing two sets of items.
Each array items has the following properties:

- items[i] = [valuei, weighti] where valuei represents the value and weighti represents
  the weight of the ith item.
- The value of each item in items is unique.

Return a 2D integer array ret where ret[i] = [valuei, weighti], with weighti being the sum of
weights of all items with value valuei.

Note: ret should be returned in ascending order by value.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2363
bun fullcheck 2363
```
