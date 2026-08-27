# 2622. Cache With Time Limit

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/cache-with-time-limit/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Write a class that allows getting and setting key-value pairs, however a time until
expiration is associated with each key.

The class has three public methods:

- set(key, value, duration): accepts an integer key, an integer value, and a duration
  in milliseconds. Once the duration has elapsed, the key should be inaccessible.
  The method should return true if the same un-expired key already exists and false
  otherwise. Both the value and duration should be overwritten if the key already exists.

- get(key): if an un-expired key exists, it should return the associated value.
  Otherwise it should return -1.

- count(): returns the count of un-expired keys.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2622
bun fullcheck 2622
```
