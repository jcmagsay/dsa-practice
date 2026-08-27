# 1146. Snapshot Array

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/snapshot-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Implement a SnapshotArray that supports the following interface:

- SnapshotArray(int length) initializes an array-like data structure with the given length.
  Initially, each element equals 0.
- void set(index, val) sets the element at the given index to be equal to val.
- int snap() takes a snapshot of the array and returns the snapId: the total number of times
  we called snap() minus 1.
- int get(index, snapId) returns the value at the given index, at the time we took the
  snapshot with the given snapId

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1146
bun fullcheck 1146
```
