# 1243. Array Transformation

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/array-transformation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an initial array arr, every day you produce a new array using the array of the
previous day.

On the i-th day, you do the following operations on the array of day i-1 to produce
the array of day i:

- If an element is smaller than both its left neighbor and its right neighbor, then this
  element is incremented.
- If an element is bigger than both its left neighbor and its right neighbor, then this
  element is decremented.

The first and last elements never change.

After some days, the array does not change. Return that final array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1243
bun fullcheck 1243
```
