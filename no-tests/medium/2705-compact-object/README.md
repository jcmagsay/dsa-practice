# 2705. Compact Object

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/compact-object/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an object or array obj, return a compact object.

A compact object is the same as the original object, except with keys containing falsy
values removed. This operation applies to the object and any nested objects. Arrays are
considered objects where the indices are keys. A value is considered falsy when
Boolean(value) returns false.

You may assume the obj is the output of JSON.parse. In other words, it is valid JSON.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2705
bun fullcheck 2705
```
