# 1157. Online Majority Element In Subarray

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/online-majority-element-in-subarray/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Design a data structure that efficiently finds the majority element of a given subarray.

The majority element of a subarray is an element that occurs threshold times or more in
the subarray.

Implementing the MajorityChecker class:

- MajorityChecker(int[] arr) Initializes the instance of the class with the given array arr.
- int query(int left, int right, int threshold) returns the element in the subarray
  arr[left...right] that occurs at least threshold times, or -1 if no such element exists.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1157
bun fullcheck 1157
```
