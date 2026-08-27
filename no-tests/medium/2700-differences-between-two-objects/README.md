# 2700. Differences Between Two Objects

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/differences-between-two-objects/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Write a function that accepts two deeply nested objects or arrays obj1 and obj2 and returns
a new object representing their differences.

The function should compare the properties of the two objects and identify any changes.
The returned object should only contains keys where the value is different from obj1 to obj2.

For each changed key, the value should be represented as an array [obj1 value, obj2 value].
Keys that exist in one object but not in the other should not be included in the returned
object. The end result should be a deeply nested object where each leaf value is a
difference array.

When comparing two arrays, the indices of the arrays are considered to be their keys.

You may assume that both objects are the output of JSON.parse.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2700
bun fullcheck 2700
```
