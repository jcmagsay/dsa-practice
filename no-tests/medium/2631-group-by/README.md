# 2631. Group By

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/group-by/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Write code that enhances all arrays such that you can call the array.groupBy(fn) method on any
array and it will return a grouped version of the array.

A grouped array is an object where each key is the output of fn(arr[i]) and each value is an
array containing all items in the original array which generate that key.

The provided callback fn will accept an item in the array and return a string key.

The order of each value list should be the order the items appear in the array. Any order of
keys is acceptable.

Please solve it without lodash's _.groupBy function.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2631
bun fullcheck 2631
```
