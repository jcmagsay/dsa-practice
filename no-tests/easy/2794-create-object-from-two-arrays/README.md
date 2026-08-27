# 2794. Create Object from Two Arrays

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/create-object-from-two-arrays/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given two arrays keysArr and valuesArr, return a new object obj. Each key-value pair in obj
should come from keysArr[i] and valuesArr[i].

If a duplicate key exists at a previous index, that key-value should be excluded. In other
words, only the first key should be added to the object.

If the key is not a string, it should be converted into a string by calling String() on it.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2794
bun fullcheck 2794
```
