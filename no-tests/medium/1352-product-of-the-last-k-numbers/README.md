# 1352. Product of the Last K Numbers

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/product-of-the-last-k-numbers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Design an algorithm that accepts a stream of integers and retrieves the product of the
last k integers of the stream.

Implement the ProductOfNumbers class:

- ProductOfNumbers() Initializes the object with an empty stream.
- void add(int num) Appends the integer num to the stream.
- int getProduct(int k) Returns the product of the last k numbers in the current list.
  You can assume that always the current list has at least k numbers.
- The test cases are generated so that, at any time, the product of any contiguous sequence
  of numbers will fit into a single 32-bit integer without overflowing.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1352
bun fullcheck 1352
```
