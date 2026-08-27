# 1722. Minimize Hamming Distance After Swap Operations

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimize-hamming-distance-after-swap-operations/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two integer arrays, source and target, both of length n. You are also given an
array allowedSwaps where each allowedSwaps[i] = [ai, bi] indicates that you are allowed to
swap the elements at index ai and index bi (0-indexed) of array source. Note that you can
swap elements at a specific pair of indices multiple times and in any order.

The Hamming distance of two arrays of the same length, source and target, is the number of
positions where the elements are different. Formally, it is the number of indices i for
0 <= i <= n-1 where source[i] != target[i] (0-indexed).

Return the minimum Hamming distance of source and target after performing any amount of swap
operations on array source.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1722
bun fullcheck 1722
```
