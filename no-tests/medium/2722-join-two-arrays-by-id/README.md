# 2722. Join Two Arrays by ID

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/join-two-arrays-by-id/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given two arrays arr1 and arr2, return a new array joinedArray. All the objects in each
of the two inputs arrays will contain an id field that has an integer value.

joinedArray is an array formed by merging arr1 and arr2 based on their id key. The length
of joinedArray should be the length of unique values of id. The returned array should be
sorted in ascending order based on the id key.

If a given id exists in one array but not the other, the single object with that id should
be included in the result array without modification.

If two objects share an id, their properties should be merged into a single object:

- If a key only exists in one object, that single key-value pair should be included in
  the object.
- If a key is included in both objects, the value in the object from arr2 should override
  the value from arr1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2722
bun fullcheck 2722
```
