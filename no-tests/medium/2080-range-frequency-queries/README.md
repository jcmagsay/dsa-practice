# 2080. Range Frequency Queries

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/range-frequency-queries/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Design a data structure to find the frequency of a given value in a given subarray.

The frequency of a value in a subarray is the number of occurrences of that value in
the subarray.

Implement the RangeFreqQuery class:

- RangeFreqQuery(int[] arr) Constructs an instance of the class with the given 0-indexed
  integer array arr.
- int query(int left, int right, int value) Returns the frequency of value in the subarray
  arr[left...right].
- A subarray is a contiguous sequence of elements within an array. arr[left...right] denotes
  the subarray that contains the elements of nums between indices left and right (inclusive).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2080
bun fullcheck 2080
```
